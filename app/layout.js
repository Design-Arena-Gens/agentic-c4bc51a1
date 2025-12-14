export const metadata = {
  title: 'Odia Song Lyrics Generator',
  description: 'Generate beautiful Odia song lyrics',
}

export default function RootLayout({ children }) {
  return (
    <html lang="or">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
