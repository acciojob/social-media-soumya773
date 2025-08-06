import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import PostsList from './PostsList'
import PostForm from './PostForm'
import SinglePostPage from './SinglePostPage'
import EditPostPage from './EditPostPage'
import UsersList from './UsersList'
import NotificationsList from './NotificationsList'
import '../styles/App.css'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<><PostForm /><PostsList /></>} />
        <Route path="posts/:postId" element={<SinglePostPage />} />
        <Route path="posts/:postId/edit" element={<EditPostPage />} />
        <Route path="users" element={<UsersList />} />
        <Route path="notifications" element={<NotificationsList />} />
      </Route>
    </Routes>
  )
}
