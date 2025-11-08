import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Rendering in Nextjs",
  description:
    "Testing how rendering works in Nextjs between server and client components",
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
