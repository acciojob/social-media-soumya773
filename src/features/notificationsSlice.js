import { createSlice, nanoid } from '@reduxjs/toolkit'

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: [],
  reducers: {
    notificationsReceived(state) {
      const newNote = { id: nanoid(), message: 'New Notification' }
      state.push(newNote)
    }
  }
})

export const { notificationsReceived } = notificationsSlice.actions
export default notificationsSlice.reducer
