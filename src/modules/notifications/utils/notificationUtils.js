export const unreadCount = (items) => items.filter((item) => !item.read).length
