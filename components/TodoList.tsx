import { getTodos } from "@/api/todos"
import TodoItem from "./TodoItem"
import Child from "./Child"

export default async function TodoList() {
  const todos = await getTodos()
  console.log("TodoList")

  return (
    <ul>
      {todos.slice(0, 2).map((todo) => (
        <TodoItem key={todo.id} {...todo} children={<Child />} />
      ))}
    </ul>
  )
}
