import { getTodos } from "@/api/todos"

export const revalidate = 0

export default async function Revalidate0() {
  const todos = await getTodos()

  return <h1>Revalidate - 0</h1>
}
