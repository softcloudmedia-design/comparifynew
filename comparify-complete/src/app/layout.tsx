import './globals.css'

export const metadata = {
  title: 'Comparify',
  description: 'AI recommendation intelligence',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}