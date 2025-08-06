import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import ReactionButtons from './ReactionButtons'
import React from 'react'

export default function PostsList() {
  const posts = useSelector(state => state.posts)
  return (
    <section className="posts-list">
      {posts.map(post => (
        <article key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.content}</p>
          <Link className="button" to={`/posts/${post.id}`}>View</Link>
          <ReactionButtons post={post} />
        </article>
      ))}
    </section>
  )
}
