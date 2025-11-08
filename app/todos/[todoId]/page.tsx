import { getTodoById } from "@/api/todos"

type TodoProps = {
  params: Promise<{ todoId: string }>
}

export default async function Todo({ params }: TodoProps) {
  const { todoId } = await params
  const todo = await getTodoById(todoId)

  return <h1>{todo.title}</h1>
}
