import { getTodoById, getTodos } from "@/api/todos"

type TodoProps = {
  params: Promise<{ todoId: string }>
}

// export const revalidate = 10 // To invalidate static params

export async function generateStaticParams() {
  const todos = await getTodos()
  return todos.map((todo) => ({ todoId: todo.id.toString() }))
}

export default async function Todo({ params }: TodoProps) {
  const { todoId } = await params
  const todo = await getTodoById(todoId)
  console.log(todo.id)

  return <h1>{todo.title}</h1>
}
