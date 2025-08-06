import { useDispatch, useSelector } from 'react-redux'
import { notificationsReceived } from '../features/notificationsSlice'
import React from 'react'

export default function NotificationsList() {
  const notifications = useSelector(state => state.notifications)
  const dispatch = useDispatch()
  return (
    <section className="notificationsList">
      <button className="button" onClick={() => dispatch(notificationsReceived())}>Refresh Notifications</button>
      {notifications.map(n => <div key={n.id}>{n.message}</div>)}
    </section>
  )
}
