import React from 'react'
import { Outlet, Link } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="App">
      <h1>GenZ</h1>
      <nav>
        <a href="/">Posts</a> | 
        <a href="/users">Users</a> | 
        <a href="/notifications">Notifications</a>
      </nav>
      <Outlet />
    </div>
  )
}
