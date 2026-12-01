import ChatWindow from './ChatWindow.vue'

Object.defineProperty(ChatWindow, 'install', {
	configurable: false,
	enumerable: false,
	value(app) {
		app.component('ChatWindow', ChatWindow)
	}
})

export default ChatWindow
