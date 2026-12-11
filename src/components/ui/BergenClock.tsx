'use client'

import { useEffect, useState } from 'react'

/** Live local time in Bergen. Renders a placeholder until mounted to avoid hydration mismatch. */
export default function BergenClock() {
  const [time, setTime] = useState<string | null>(null)
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat('nb-NO', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Oslo' }).format(new Date())
    setTime(format())
    const id = setInterval(() => setTime(format()), 15_000)
    return () => clearInterval(id)
  }, [])
  return <span className="tabular-nums">{time ?? '--:--'}</span>
}
