export default (room, currentUserId, textMessages) => {
	if (room.typingUsers && room.typingUsers.length) {
		const typingUsers = room.users.filter(user => {
			if (user._id === currentUserId) return false
			if (room.typingUsers.indexOf(user._id) === -1) return false
			if (user.status && user.status.state === 'offline') return false
			return true
		})

		if (!typingUsers.length) return

		if (room.users.length === 2) {
			return textMessages.IS_TYPING
		} else {
			return (
				typingUsers.map(user => user.username).join(', ') +
				' ' +
				textMessages.IS_TYPING
			)
		}
	}
}
