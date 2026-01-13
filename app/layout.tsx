import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "SafeDep Insights",
  description: "Open source package insights and security analysis",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.githubassets.com/css2?family=Mona+Sans:wght@200;300;400;500;600;700;800;900&display=swap" />
      </head>
      <body className="font-mona-sans">{children}</body>
    </html>
  )
}
