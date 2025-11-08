import { getTodos } from "@/api/todos"

export const revalidate = 5

export default async function Revalidate5() {
  const todos = await getTodos()

  return <h1>Revalidate - 5</h1>
}
