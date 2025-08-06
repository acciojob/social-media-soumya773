import { useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import React from 'react'

export default function SinglePostPage() {
  const { postId } = useParams()
  const post = useSelector(state => state.posts.find(p => p.id === postId))
  if (!post) return <p>Post not found</p>
  return (
    <section className="post">
      <h2>{post.title}</h2>
      <p>{post.content}</p>
      <Link className="button" to={`/posts/${post.id}/edit`}>Edit</Link>
    </section>
  )
}
