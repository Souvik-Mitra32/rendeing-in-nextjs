import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Static paths",
  description: "Testing how static site generation (SSG) works.",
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
