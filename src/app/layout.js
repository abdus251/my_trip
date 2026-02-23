import { Jost } from 'next/font/google'
import './globals.css'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

const jost = Jost({
  subsets: ['latin'],
  variable: '--font-jost',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
})

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body
        className={`${jost.variable} font-jost antialiased overflow-x-hidden`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
