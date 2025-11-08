"use client"

import { useEffect, useState } from "react"

export default function Window() {
  const [height, setHeight] = useState(0)

  useEffect(() => {
    setHeight(window.innerHeight)
  }, [])

  return <h2>Window height: {height}</h2>
}
