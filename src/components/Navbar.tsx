"use client"

import Link from "next/link"
import { useState } from "react"

export default function Navbar() {

 const [open,setOpen] = useState(false)

 return (

<nav className="bg-black border-b border-gray-800 px-10 py-4 flex justify-between items-center">

<Link href="/" className="flex items-center gap-2 group">

<img src="/logo.png" className="w-10 h-10"/>

<span className="text-xl font-bold group-hover:text-yellow-400 transition">
WebStore
</span>

</Link>

<div className="flex gap-8">

<Link href="/" className="hover:text-yellow-400">
Home
</Link>

<div className="relative group">

<span className="cursor-pointer hover:text-yellow-400">
Products
</span>

<div className="absolute hidden group-hover:block bg-black border p-4">

<Link href="/products/men">Men</Link>
<br/>
<Link href="/products/women">Women</Link>

</div>

</div>

<Link href="/about" className="hover:text-yellow-400">
About
</Link>

<Link href="/contact" className="hover:text-yellow-400">
Contact
</Link>

<Link href="/cart" className="hover:text-yellow-400">
Cart
</Link>

</div>

</nav>
 )
}