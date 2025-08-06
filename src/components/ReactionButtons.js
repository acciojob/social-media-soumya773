import { useDispatch } from 'react-redux'
import { reactionAdded } from '../features/postsSlice'
import React from 'react'

const reactions = ['👍', '❤️', '😂', '😮', '❌']

export default function ReactionButtons({ post }) {
  const dispatch = useDispatch()
  return (
    <div>
      {reactions.map(r => (
        <button key={r} onClick={() => dispatch(reactionAdded({ postId: post.id, reaction: r }))}>
          {r} {post.reactions[r]}
        </button>
      ))}
    </div>
  )
}
