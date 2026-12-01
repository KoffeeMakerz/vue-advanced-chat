// Credits to https://github.com/grishkovelli/vue-audio-recorder

let lamejs = null

const MISSING_LAMEJS =
	'You must add lamejs in your dependencies to use the audio recorder. Please run "npm install lamejs --save"'

/**
 * lamejs is optional and only needed for audio recording, so it is loaded the first time a recording starts.
 * Resolves once the encoder can be created; rejects when lamejs is not installed.
 */
export function loadMp3Encoder() {
	if (lamejs) return Promise.resolve()
	return import('lamejs')
		.then(module => {
			lamejs = module.Mp3Encoder ? module : module.default
		})
		.catch(() => {
			throw new Error(MISSING_LAMEJS)
		})
}

export default class {
	constructor(config) {
		if (!lamejs) {
			throw new Error(MISSING_LAMEJS)
		}

		this.bitRate = config.bitRate
		this.sampleRate = config.sampleRate
		this.dataBuffer = []
		this.encoder = new lamejs.Mp3Encoder(1, this.sampleRate, this.bitRate)
	}

	encode(arrayBuffer) {
		const maxSamples = 1152
		const samples = this._convertBuffer(arrayBuffer)
		let remaining = samples.length

		for (let i = 0; remaining >= 0; i += maxSamples) {
			const left = samples.subarray(i, i + maxSamples)
			const buffer = this.encoder.encodeBuffer(left)
			this.dataBuffer.push(new Int8Array(buffer))
			remaining -= maxSamples
		}
	}

	finish() {
		this.dataBuffer.push(this.encoder.flush())
		const blob = new Blob(this.dataBuffer, { type: 'audio/mp3' })
		this.dataBuffer = []

		return {
			id: Date.now(),
			blob,
			url: URL.createObjectURL(blob)
		}
	}

	_floatTo16BitPCM(input, output) {
		for (let i = 0; i < input.length; i++) {
			const s = Math.max(-1, Math.min(1, input[i]))
			output[i] = s < 0 ? s * 0x8000 : s * 0x7fff
		}
	}

	_convertBuffer(arrayBuffer) {
		const data = new Float32Array(arrayBuffer)
		const out = new Int16Array(arrayBuffer.length)
		this._floatTo16BitPCM(data, out)
		return out
	}
}
