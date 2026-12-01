import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { shallowMount } from '@vue/test-utils'
import RoomsList from '../../src/ChatWindow/RoomsList/RoomsList.vue'

import mockData from './mock-data'

let wrapper

beforeEach(() => {
	wrapper = shallowMount(RoomsList, {
		props: {
			currentUserId: mockData.currentUserId,
			textMessages: mockData.textMessages,
			showRoomsList: true,
			showAddRoom: mockData.showAddRoom,
			textFormatting: mockData.textFormatting,
			isMobile: false,
			rooms: mockData.rooms,
			loadingRooms: mockData.loadingRooms,
			roomsLoaded: mockData.roomsLoaded,
			room: mockData.rooms[0],
			roomActions: mockData.roomActions,
			roomTypes: [],
			linkOptions: { disabled: false, target: '_blank' }
		}
	})
})

afterEach(() => {
	wrapper.unmount()
})

describe('RoomsList', () => {
	test('is a Vue instance', () => {
		expect(wrapper.exists()).toBe(true)
	})
})
