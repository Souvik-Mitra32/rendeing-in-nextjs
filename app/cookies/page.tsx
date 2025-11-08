import { cookies } from "next/headers"

const COOKIE_NAME = "Name"

export default async function Cookies() {
  const c = (await cookies()).get(COOKIE_NAME)

  return (
    <>
      <h1>Your Cookie "{COOKIE_NAME}" is:</h1>
      <h2>{c?.value}</h2>
    </>
  )
}
