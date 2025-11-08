import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Static vs Dynamic",
  description:
    "Testing how rendering works in Nextjs between static and dynamic routes",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
