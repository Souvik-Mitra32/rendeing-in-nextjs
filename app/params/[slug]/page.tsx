type SlugProps = {
  params: Promise<{ slug: string }>
}

export default async function Slug({ params }: SlugProps) {
  const { slug } = await params

  return <h1>Your params is - {slug}</h1>
}
