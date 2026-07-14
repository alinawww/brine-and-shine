import { useState, useRef, useEffect } from 'react'
import { NotificationPanel } from '../design-system'
import { useNotifications } from '../hooks/useNotifications'

export function NotificationBell() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { notifications, unreadCount, readIds, markRead, markAllRead, clearAll } = useNotifications()

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <NotificationPanel
        open={open}
        onToggle={() => setOpen(o => !o)}
        notifications={notifications}
        unreadCount={unreadCount}
        readIds={readIds}
        onMarkRead={markRead}
        onMarkAllRead={markAllRead}
        onClearAll={clearAll}
        jarHref={jarId => `/jars/${jarId}`}
      />
    </div>
  )
}
