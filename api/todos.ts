export type Todo = {
  userId: number
  id: number
  title: string
  completed: boolean
}

export async function getTodos() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos")
  return res.json() as Promise<Todo[]>
}

export async function getTodoById(todoId: string) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/todos/${todoId}`
  )
  return res.json() as Promise<Todo>
}
