import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Dynamic Functions",
  description: "Testing how to work with dynamic functions in Nextjs",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          <Link href="/cookies">Cookies</Link>
          <Link href="/headers">Headers</Link>
          <Link href="/params">Params</Link>
          <Link href="/search-params">Search Params</Link>
        </div>
        {children}
      </body>
    </html>
  )
}
