import { useSyncExternalStore } from 'react'

let currentTime = new Date()
const listeners = new Set()
let intervalId = null

function subscribe(listener) {
  listeners.add(listener)

  if (listeners.size === 1) {
    currentTime = new Date()
    intervalId = setInterval(() => {
      currentTime = new Date()
      listeners.forEach((callback) => callback())
    }, 1000)
  }

  return () => {
    listeners.delete(listener)

    if (listeners.size === 0 && intervalId !== null) {
      clearInterval(intervalId)
      intervalId = null
    }
  }
}

function getSnapshot() {
  return currentTime
}

function useCurrentTime() {
  return useSyncExternalStore(subscribe, getSnapshot)
}

export default useCurrentTime
