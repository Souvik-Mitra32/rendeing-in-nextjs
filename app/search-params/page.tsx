import Form from "@/components/Form"

type SearchParamsProps = {
  searchParams: Promise<any>
}

export default async function SearchParams({
  searchParams,
}: SearchParamsProps) {
  const { query } = await searchParams

  return (
    <>
      <h1>Your query is - {!query ? "empty" : query}</h1>
      <Form />
    </>
  )
}
