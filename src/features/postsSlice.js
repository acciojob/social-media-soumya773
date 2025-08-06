import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = [
  { id: '1', title: 'First Post', content: 'Hello!', user: '1', reactions: {  "👍": 0, "❤️": 0, "😂": 0, "😮": 0, "❌": 0} },
]

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    postAdded: {
      reducer(state, action) { state.push(action.payload) },
      prepare(title, content, user) {
        return { payload: { id: nanoid(), title, content, user, reactions: {  "👍": 0, "❤️": 0, "😂": 0, "😮": 0, "❌": 0} } }
      }
    },
    postUpdated(state, action) {
      const { id, title, content } = action.payload
      const existing = state.find(p => p.id === id)
      if (existing) { existing.title = title; existing.content = content }
    },
    reactionAdded(state, action) {
      const { postId, reaction } = action.payload
      const existing = state.find(p => p.id === postId)
      if (existing && reaction !== '❌') { existing.reactions[reaction]++ }
    }
  }
})

export const { postAdded, postUpdated, reactionAdded } = postsSlice.actions
export default postsSlice.reducer
