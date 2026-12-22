import { Jost, Marcellus } from 'next/font/google'

export const marcellus = Marcellus({ subsets: ['latin'], variable: '--fonte-titulo', weight: '400', display: 'swap' })

export const jost = Jost({ subsets: ['latin'], variable: '--fonte-jost', weight: ['300', '400', '500'], display: 'swap' })
