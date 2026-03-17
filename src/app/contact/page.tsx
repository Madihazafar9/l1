"use client"

import { useState } from "react"

export default function Contact(){

const [message,setMessage] = useState("")
const [sent,setSent] = useState(false)

const send = async()=>{

 await fetch("/api/contact",{
  method:"POST",
  body:JSON.stringify({message})
 })

 setSent(true)

}

return(

<div className="p-10 max-w-xl">

<h1 className="text-3xl mb-6">
Contact Us
</h1>

{sent ? (

<p className="text-green-400">
Message sent successfully
</p>

) : (

<>

<textarea
className="w-full p-4 bg-black border"
placeholder="Your Message"
onChange={(e)=>setMessage(e.target.value)}
/>

<button
onClick={send}
className="mt-4 bg-yellow-500 px-6 py-3"
>
Send Message
</button>

</>

)}

</div>

)

}