import { headers } from "next/headers"

const SEARCH_HEADER = "User-Agent"

export default async function Headers() {
  const h = (await headers()).get(SEARCH_HEADER)

  return (
    <>
      <h1>Your Header "{SEARCH_HEADER}" is:</h1>
      <p>{h}</p>
    </>
  )
}
