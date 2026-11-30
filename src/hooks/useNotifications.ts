import { useEffect, useCallback } from 'react'
import { useJars } from './useJars'
import { createLocalStore, useLocalStore } from './localStore'
import type { Milestone } from '../data/milestones'
import { getJarState } from '../domain/fermentation'

export interface Notification {
  id: string
  jarId: string
  jarName: string
  ingredientId: string
  milestone: Milestone
  triggeredAt: string
  readAt?: string
}

const NO_NOTIFICATIONS: Notification[] = []
const NO_READ_IDS = new Set<string>()

const notificationStore = createLocalStore<Notification[]>(
  'brineandshine_notifications',
  raw => JSON.parse(raw ?? '[]'),
  NO_NOTIFICATIONS,
)
const readStore = createLocalStore<Set<string>>(
  'brineandshine_notifications_read',
  raw => new Set(JSON.parse(raw ?? '[]')),
  NO_READ_IDS,
)

export function useNotifications() {
  const { jars } = useJars()
  const notifications = useLocalStore(notificationStore)
  const readIds = useLocalStore(readStore)

  const generateNotifications = useCallback(() => {
    const now = new Date()
    const existing = notificationStore.get()
    const existingIds = new Set(existing.map(n => n.id))
    const newNotifications: Notification[] = []

    jars.forEach(jar => {
      const state = getJarState(jar, now)
      if (state.phase !== 'fermenting' && state.phase !== 'ready') return

      state.milestones.forEach(({ reached, reachedDate, ...milestone }) => {
        const notifId = `${jar.id}-day${milestone.day}-${milestone.type}`
        if (!reached || existingIds.has(notifId)) return
        newNotifications.push({
          id: notifId,
          jarId: jar.id,
          jarName: jar.name,
          ingredientId: jar.ingredient,
          milestone,
          triggeredAt: reachedDate.toISOString(),
        })
      })
    })

    if (newNotifications.length > 0) {
      const updated = [...existing, ...newNotifications]
        .sort((a, b) =>
          new Date(b.triggeredAt).getTime() - new Date(a.triggeredAt).getTime()
        )
      notificationStore.set(updated)
    }
  }, [jars])

  useEffect(() => {
    generateNotifications()
  }, [generateNotifications])

  const markRead = useCallback((notifId: string) => {
    readStore.set(new Set([...readIds, notifId]))
  }, [readIds])

  const markAllRead = useCallback(() => {
    readStore.set(new Set(notifications.map(n => n.id)))
  }, [notifications])

  const clearAll = useCallback(() => {
    notificationStore.set([])
    readStore.set(new Set())
  }, [])

  const unreadNotifications = notifications.filter(n => !readIds.has(n.id))
  const unreadCount = unreadNotifications.length

  return {
    notifications,
    unreadNotifications,
    unreadCount,
    readIds,
    markRead,
    markAllRead,
    clearAll,
  }
}
