import { useDispatch, useSelector } from 'react-redux'
import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { postUpdated } from '../features/postsSlice'
import React from 'react'

export default function EditPostPage() {
  const { postId } = useParams()
  const post = useSelector(state => state.posts.find(p => p.id === postId))
  const [title, setTitle] = useState(post?.title || '')
  const [content, setContent] = useState(post?.content || '')
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const onSave = () => {
    dispatch(postUpdated({ id: postId, title, content }))
    navigate(`/posts/${postId}`)
  }

  return (
    <section>
      <input id="postTitle" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea id="postContent" value={content} onChange={e => setContent(e.target.value)} />
      <button onClick={onSave}>Save Post</button>
    </section>
  )
}
