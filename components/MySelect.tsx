"use client"

import dynamic from "next/dynamic"

const Select = dynamic(() => import("react-select"), { ssr: false })

const OPTIONS = [
  { value: "1", label: "One" },
  { value: "2", label: "Two" },
]

export default function MySelect() {
  return <Select options={OPTIONS} />
}
