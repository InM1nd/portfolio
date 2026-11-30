import { Archivo, Inter, Space_Mono } from 'next/font/google'

export const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--f-archivo', display: 'swap' })
export const inter = Inter({ subsets: ['latin'], variable: '--f-inter', display: 'swap' })
export const mono = Space_Mono({ subsets: ['latin'], weight: ['400', '700'], variable: '--f-mono', display: 'swap' })

/** Class list for the classic root element. */
export const classicFonts = `${archivo.variable} ${inter.variable} ${mono.variable}`
