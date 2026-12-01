<template>
	<div class="vac-infinite-loader">
		<div v-show="status === 'loading'">
			<slot name="spinner" />
		</div>
		<div v-if="status === 'complete' && isFirstLoad">
			<slot name="no-results" />
		</div>
		<div v-if="status === 'complete' && !isFirstLoad">
			<slot name="no-more" />
		</div>
	</div>
</template>

<script>
/**
 * Emits `infinite` with a { loaded, complete, reset } state when its scroll container nears the end, the same
 * contract as vue-infinite-loading (which is Vue 2 only). With direction "top" it keeps the reading position
 * while older items are added above.
 */
const READY = 'ready'
const LOADING = 'loading'
const COMPLETE = 'complete'

export default {
	name: 'InfiniteLoading',

	props: {
		distance: { type: Number, default: 100 },
		direction: { type: String, default: 'bottom' },
		// CSS selector of the scroll container, looked up from this component's ancestors.
		forceUseInfiniteWrapper: { type: String, default: '' }
	},

	emits: ['infinite'],

	data() {
		return {
			status: READY,
			isFirstLoad: true,
			scrollParent: null,
			savedScrollHeight: null
		}
	},

	mounted() {
		this.scrollParent = this.getScrollParent()
		this.stateChanger = {
			loaded: this.onLoaded,
			complete: this.onComplete,
			reset: this.onReset
		}
		this.listenTimer = setTimeout(() => {
			this.onScroll()
			this.scrollParent.addEventListener('scroll', this.onScroll, { passive: true })
		})
	},

	beforeUnmount() {
		clearTimeout(this.listenTimer)
		clearTimeout(this.throttleTimer)
		if (this.scrollParent) {
			this.scrollParent.removeEventListener('scroll', this.onScroll)
		}
	},

	methods: {
		getScrollParent() {
			const wrapper =
				this.forceUseInfiniteWrapper && this.$el.closest(this.forceUseInfiniteWrapper)
			if (wrapper) return wrapper

			let el = this.$el.parentElement
			while (el && el !== document.body) {
				if (['scroll', 'auto'].includes(getComputedStyle(el).overflowY)) return el
				el = el.parentElement
			}
			return window
		},
		isVisible() {
			return this.$el.offsetWidth + this.$el.offsetHeight > 0
		},
		currentDistance() {
			if (this.direction === 'top') {
				return this.scrollParent === window ? window.pageYOffset : this.scrollParent.scrollTop
			}
			const top = this.$el.getBoundingClientRect().top
			const bottom =
				this.scrollParent === window
					? window.innerHeight
					: this.scrollParent.getBoundingClientRect().bottom
			return top - bottom
		},
		onScroll() {
			if (this.status !== READY || this.throttleTimer) return
			this.throttleTimer = setTimeout(() => {
				this.throttleTimer = null
			}, 50)
			this.attemptLoad()
		},
		attemptLoad() {
			if (this.status === COMPLETE) return
			if (!this.isVisible() || this.currentDistance() > this.distance) {
				if (this.status === LOADING) this.status = READY
				return
			}
			this.status = LOADING
			if (this.direction === 'top') {
				this.$nextTick(() => {
					this.savedScrollHeight = this.scrollElement().scrollHeight
				})
			}
			this.$emit('infinite', this.stateChanger)
		},
		scrollElement() {
			return this.scrollParent === window ? document.documentElement : this.scrollParent
		},
		onLoaded() {
			this.isFirstLoad = false
			if (this.direction === 'top') {
				this.$nextTick(() => {
					const target = this.scrollElement()
					if (typeof this.savedScrollHeight === 'number') {
						target.scrollTop = target.scrollHeight - this.savedScrollHeight + target.scrollTop
					}
					this.savedScrollHeight = null
				})
			}
			if (this.status === LOADING) {
				this.$nextTick(() => this.attemptLoad())
			}
		},
		onComplete() {
			this.status = COMPLETE
			this.scrollParent.removeEventListener('scroll', this.onScroll)
		},
		onReset() {
			this.status = READY
			this.isFirstLoad = true
			this.savedScrollHeight = null
			this.scrollParent.addEventListener('scroll', this.onScroll, { passive: true })
			setTimeout(() => this.onScroll())
		}
	}
}
</script>
