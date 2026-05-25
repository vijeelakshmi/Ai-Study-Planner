import { useState, useEffect, useRef } from 'react'

export default function useTimer(initialSeconds) {
  const [time, setTime] = useState(initialSeconds)
  const [isActive, setIsActive] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (isActive && time > 0) {
      intervalRef.current = setInterval(() => {
        setTime(prev => prev - 1)
      }, 1000)
    } else if (time === 0 && isActive) {
      setIsActive(false)
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [isActive, time])

  const startTimer = () => setIsActive(true)
  const pauseTimer = () => setIsActive(false)
  const resetTimer = () => {
    setIsActive(false)
    setTime(initialSeconds)
  }

  return { time, isActive, startTimer, pauseTimer, resetTimer, setTime }
}