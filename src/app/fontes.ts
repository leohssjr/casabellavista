import { Jost } from 'next/font/google'
import localFont from 'next/font/local'

export const boska = localFont({
  variable: '--fonte-boska',
  display: 'swap',
  src: [
    { path: './fonts/Boska-Light.woff2', weight: '300', style: 'normal' },
    { path: './fonts/Boska-LightItalic.woff2', weight: '300', style: 'italic' },
  ],
})

export const jost = Jost({ subsets: ['latin'], variable: '--fonte-jost', weight: ['300', '400', '500'], display: 'swap' })
