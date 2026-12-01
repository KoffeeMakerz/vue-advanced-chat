<template>
	<div
		class="vac-progress-circle"
		:style="{ width: `${diameter}px`, height: `${diameter}px` }"
	>
		<svg :width="diameter" :height="diameter" :viewBox="`0 0 ${diameter} ${diameter}`">
			<circle
				:cx="center"
				:cy="center"
				:r="radius"
				fill="none"
				:stroke="circleColor"
				:stroke-width="circleWidth"
			/>
			<circle
				:cx="center"
				:cy="center"
				:r="radius"
				fill="none"
				:stroke="color"
				:stroke-width="circleWidth"
				stroke-linecap="round"
				:stroke-dasharray="circumference"
				:stroke-dashoffset="dashOffset"
				:transform="`rotate(-90 ${center} ${center})`"
			/>
		</svg>
		<div class="vac-progress-circle-inner">
			<slot />
		</div>
	</div>
</template>

<script>
/** Upload progress ring (replaces vue-progress-circle, which is Vue 2 only). */
export default {
	name: 'ProgressCircle',

	props: {
		completedSteps: { type: Number, default: 0 },
		totalSteps: { type: Number, default: 100 },
		diameter: { type: Number, default: 50 },
		circleWidth: { type: Number, default: 5 },
		circleColor: { type: String, default: '#f3f3f3' },
		color: { type: String, default: '#442D65' }
	},

	computed: {
		center() {
			return this.diameter / 2
		},
		radius() {
			return (this.diameter - this.circleWidth) / 2
		},
		circumference() {
			return 2 * Math.PI * this.radius
		},
		dashOffset() {
			const ratio = this.totalSteps
				? Math.min(Math.max(this.completedSteps / this.totalSteps, 0), 1)
				: 0
			return this.circumference * (1 - ratio)
		}
	}
}
</script>

<style lang="scss">
.vac-progress-circle {
	position: relative;
	display: inline-flex;
	align-items: center;
	justify-content: center;

	svg {
		position: absolute;
		top: 0;
		left: 0;
	}

	.vac-progress-circle-inner {
		position: relative;
		font-size: 12px;
	}
}
</style>
