"use client"

import { useEffect, useState } from "react"

const images = [
 "/slide1.jpg",
 "/slide2.jpg",
 "/slide3.jpg"
]

export default function Slideshow(){

 const [index,setIndex] = useState(0)

 useEffect(()=>{

 const interval = setInterval(()=>{
  setIndex((prev)=>(prev+1)%images.length)
 },3000)

 return ()=>clearInterval(interval)

 },[])

 return(

<div className="w-full h-125 overflow-hidden rounded-lg">

<img
 src={images[index]}
 className="w-full h-full object-cover transition-all duration-700"
/>

</div>

 )
}