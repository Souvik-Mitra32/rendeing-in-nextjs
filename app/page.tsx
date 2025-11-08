import { getTodos } from "@/api/todos"
import MySelect from "@/components/MySelect"
import TodoList from "@/components/TodoList"
import Window from "@/components/Window"

export default async function Home() {
  const todos = await getTodos()
  console.log("Home")

  return (
    <>
      <MySelect />
      <h1>Todos count: {todos.length}</h1>
      <Window />
      <TodoList />
    </>
  )
}
