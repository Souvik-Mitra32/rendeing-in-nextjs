import { getRandomNumber } from "@/utils/actions"

export default async function RandomNumber() {
  const randomNumber = await getRandomNumber()

  return <h1>{randomNumber}</h1>
}
