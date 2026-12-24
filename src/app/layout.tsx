import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
export const metadata:Metadata={title:"GUITAR WORLD — Find Your Perfect Sound",description:"Discover guitars, gear and your own sound. The ultimate guitar experience."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><header className="topbar"><Link href="/" className="brand">GUITAR<span>WORLD</span><i>®</i></Link><nav><Link href="/">HOME</Link><a href="/#catalog">CATALOG</a><Link href="/guitar-lab">GUITAR LAB</Link><Link href="/account">ACCOUNT</Link></nav><Link className="nav-cta" href="/#catalog">FIND YOUR GUITAR <span>↗</span></Link></header>{children}</body></html>}