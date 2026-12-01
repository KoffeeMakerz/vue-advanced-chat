<template>
	<div class="vac-wrapper">
		<div>
			<div
				class="vac-svg-button"
				:class="{ 'vac-emoji-reaction': emojiReaction }"
				style="margin-right: -3px"
				@click.stop="toggle"
				@click="openEmoji"
			>
				<slot name="emoji-picker-icon">
					<svg-icon name="emoji" :param="emojiReaction ? 'reaction' : ''" />
				</slot>
			</div>
			<div v-if="visible" v-click-outside="hide">
				<div v-if="emojiOpened">
					<transition name="vac-slide-up" appear>
						<div
							class="vac-emoji-picker"
							:class="{ 'vac-picker-reaction': emojiReaction }"
							:style="{
								height: `${emojiPickerHeight}px`,
								top: positionTop ? emojiPickerHeight : `${emojiPickerTop}px`,
								display: emojiPickerTop || !emojiReaction ? 'initial' : 'none'
							}"
						>
							<div class="vac-emoji-picker__search">
								<input
									v-model="search"
									type="text"
									:placeholder="textMessages.SEARCH_EMOJI"
								/>
							</div>
							<div>
								<div v-for="(emojiGroup, category) in emojis" :key="category">
									<h5 v-if="category !== 'Frequently used'">
										{{ category }}
									</h5>
									<div v-if="category !== 'Frequently used'" class="vac-emojis">
										<span
											v-for="(emoji, emojiName) in emojiGroup"
											:key="emojiName"
											:title="emojiName"
											@click="append({ emoji, emojiName })"
										>
											{{ emoji }}
										</span>
									</div>
								</div>
							</div>
						</div>
					</transition>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
import emojiTable from '../utils/emojis'
import clickOutside from '../utils/click-outside'

import SvgIcon from './SvgIcon.vue'

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions#escaping
const escapeRegExp = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export default {
	components: {
		SvgIcon
	},

	directives: {
		clickOutside
	},

	props: {
		emojiOpened: { type: Boolean, default: false },
		emojiReaction: { type: Boolean, default: false },
		roomFooterRef: { type: HTMLDivElement, default: null },
		positionTop: { type: Boolean, default: false },
		textMessages: { type: Object, required: true }
	},

	emits: ['add-emoji', 'open-emoji'],

	data() {
		return {
			search: '',
			visible: false,
			emojiPickerHeight: 320,
			emojiPickerTop: 0
		}
	},

	computed: {
		// Same search as vue-emoji-picker: emoji names containing the search text, empty categories dropped.
		emojis() {
			if (!this.search) return emojiTable
			const pattern = new RegExp(`.*${escapeRegExp(this.search)}.*`)
			const result = {}
			Object.keys(emojiTable).forEach(category => {
				const matches = {}
				Object.keys(emojiTable[category]).forEach(name => {
					if (pattern.test(name)) matches[name] = emojiTable[category][name]
				})
				if (Object.keys(matches).length) result[category] = matches
			})
			return result
		}
	},

	mounted() {
		document.addEventListener('keyup', this.escape)
	},

	beforeUnmount() {
		document.removeEventListener('keyup', this.escape)
	},

	methods: {
		toggle() {
			this.visible = !this.visible
		},
		hide() {
			this.visible = false
		},
		escape(e) {
			if (this.visible && e.key === 'Escape') this.visible = false
		},
		append({ emoji, emojiName }) {
			this.$emit('add-emoji', { icon: emoji, name: emojiName })
		},
		openEmoji(ev) {
			this.$emit('open-emoji', true)
			this.setEmojiPickerPosition(
				ev.clientY,
				ev.view.innerWidth,
				ev.view.innerHeight
			)
		},
		setEmojiPickerPosition(clientY, innerWidth, innerHeight) {
			setTimeout(() => {
				const mobileSize = innerWidth < 500 || innerHeight < 700

				if (!this.roomFooterRef) {
					return
				}

				if (mobileSize) {
					this.emojiPickerTop = 100
					this.emojiPickerHeight = innerHeight - 200
				} else {
					const roomFooterTop = this.roomFooterRef.getBoundingClientRect().top
					const pickerTopPosition =
						roomFooterTop - clientY > this.emojiPickerHeight - 50

					if (pickerTopPosition) this.emojiPickerTop = clientY + 10
					else this.emojiPickerTop = clientY - this.emojiPickerHeight - 10
				}
			})
		}
	}
}
</script>

<style lang="scss">
.vac-wrapper {
	position: relative;
	display: flex;

	.vac-emoji-picker {
		position: absolute;
		z-index: 9999;
		bottom: 32px;
		left: 0px;
		width: 240px;
		overflow: scroll;
		padding: 16px;
		box-sizing: border-box;
		border-radius: 0.5rem;
		background: var(--chat-emoji-bg-color);
		box-shadow: 0 1px 2px -2px rgba(0, 0, 0, 0.1),
			0 1px 2px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 1px rgba(0, 0, 0, 0.1);
	}

	.vac-picker-reaction {
		position: fixed;
		top: initial;
		right: initial;
	}

	.vac-emoji-picker__search {
		display: flex;
	}

	.vac-emoji-picker__search > input {
		flex: 1;
		border-radius: 10rem;
		border: var(--chat-border-style);
		padding: 5px 10px;
		outline: none;
		background: var(--chat-bg-color-input);
		color: var(--chat-color);
	}

	.vac-emoji-picker h5 {
		margin: 15px 0 8px;
		color: #b1b1b1;
		text-transform: uppercase;
		font-size: 0.8rem;
		cursor: default;
	}

	.vac-emoji-picker .vac-emojis {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
	}

	.vac-emoji-picker .vac-emojis:after {
		content: '';
		flex: auto;
	}

	.vac-emoji-picker .vac-emojis span {
		padding: 0.2rem;
		cursor: pointer;
		border-radius: 5px;
	}

	.vac-emoji-picker .vac-emojis span:hover {
		background: var(--chat-sidemenu-bg-color-hover);
		cursor: pointer;
	}

	.vac-emoji-reaction svg {
		height: 19px;
		width: 19px;
	}
}
</style>
