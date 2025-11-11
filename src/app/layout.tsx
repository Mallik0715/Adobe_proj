import './globals.css'
import { ReactNode } from 'react'

export const metadata = {
  title: 'Tech.Care Dashboard',
  description: 'Frontend Developer Skill Test — Coalition Technologies',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
