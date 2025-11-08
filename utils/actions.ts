import { connection } from "next/server"

export async function getRandomNumber() {
  await connection()
  return Math.random()
}
