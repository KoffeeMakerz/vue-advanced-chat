/**
 * Calls the bound handler when a click lands outside the element (replaces v-click-outside, which is Vue 2 only).
 * The listener is attached after the current event finishes, so the click that opened the element does not
 * immediately close it.
 */
export default {
	mounted(el, binding) {
		el.__vacClickOutside__ = event => {
			if (typeof binding.value !== 'function') return
			if (el === event.target || el.contains(event.target)) return
			binding.value(event)
		}
		el.__vacClickOutsideTimer__ = setTimeout(() => {
			document.documentElement.addEventListener('click', el.__vacClickOutside__)
		})
	},
	unmounted(el) {
		clearTimeout(el.__vacClickOutsideTimer__)
		document.documentElement.removeEventListener('click', el.__vacClickOutside__)
		delete el.__vacClickOutside__
		delete el.__vacClickOutsideTimer__
	}
}
