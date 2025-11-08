export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      {children}
      <p>Append anything after "params" following by a "/"</p>
    </>
  )
}
