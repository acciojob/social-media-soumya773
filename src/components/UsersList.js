import { useSelector } from 'react-redux'
import { useState } from 'react'
import React from 'react'

export default function UsersList() {
  const users = useSelector(state => state.users)
  const posts = useSelector(state => state.posts)
  const [selected, setSelected] = useState(null)
  const filteredPosts = selected ? posts.filter(p => p.user === selected) : []
  return (
    <section>
      <ul>
        {users.map(u => (
          <li key={u.id} onClick={() => setSelected(u.id)}>{u.name}</li>
        ))}
      </ul>
      {filteredPosts.map(p => (
        <div key={p.id} className="post">
          <h3>{p.title}</h3>
        </div>
      ))}
    </section>
  )
}
