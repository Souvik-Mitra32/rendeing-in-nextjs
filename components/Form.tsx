"use client"

import { useRouter, useSearchParams } from "next/navigation"

export default function Form() {
  const searchParams = useSearchParams()
  const router = useRouter()

  return (
    <form>
      <label htmlFor="query">Search: </label>
      <input
        type="text"
        id="query"
        name="query"
        value={searchParams.get("query") || ""}
        onChange={(e) => {
          const params = new URLSearchParams(searchParams)
          params.set("query", e.target.value)
          router.push(`/search-params?${params}`)
        }}
      />
    </form>
  )
}
