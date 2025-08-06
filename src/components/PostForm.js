import { useDispatch, useSelector } from 'react-redux'
import { useState } from 'react'
import { postAdded } from '../features/postsSlice'
import React from 'react'

export default function PostForm() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [user, setUser] = useState('')
  const users = useSelector(state => state.users)
  const dispatch = useDispatch()

  const onSave = () => {
    if (title && content && user) {
      dispatch(postAdded(title, content, user))
      setTitle(''); setContent('')
    }
  }

  return (
    <section>
      <h2>Create Post</h2>
      <input id="postTitle" value={title} onChange={e => setTitle(e.target.value)} placeholder="Title"/>
      <select id="postAuthor" value={user} onChange={e => setUser(e.target.value)}>
        <option value=""></option>
        {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
      </select>
      <textarea id="postContent" value={content} onChange={e => setContent(e.target.value)} />
      <button onClick={onSave}>Save Post</button>
    </section>
  )
}
