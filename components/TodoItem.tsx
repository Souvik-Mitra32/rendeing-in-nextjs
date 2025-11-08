"use client"

import { ReactNode } from "react"

type TodoItemProps = {
  title: string
  children: ReactNode
}

export default function TodoItem({ title, children }: TodoItemProps) {
  console.log("TodoItem")

  return (
    <li>
      {title} {children}
    </li>
  )
}
