"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function AdminLogin(){

 const router = useRouter()

 const [email,setEmail] = useState("")
 const [password,setPassword] = useState("")
 const [show,setShow] = useState(false)

 const login = async()=>{

 const res = await fetch("/api/admin/login",{
  method:"POST",
  body:JSON.stringify({email,password})
 })

 if(res.ok){
  router.push("/admin/dashboard")
 }

 }

 return(

<div className="flex justify-center items-center h-screen">

<div className="bg-gray-900 p-10 rounded w-96">

<h1 className="text-2xl mb-5">
Admin Login
</h1>

<input
className="w-full p-2 mb-3 bg-black"
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<div className="relative">

<input
type={show ? "text" : "password"}
className="w-full p-2 bg-black"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button
onClick={()=>setShow(!show)}
className="absolute right-2 top-2 text-sm"
>
{show ? "Hide" : "View"}
</button>

</div>

<button
onClick={login}
className="mt-4 w-full bg-yellow-500 p-2"
>
Login
</button>

</div>

</div>

 )
}