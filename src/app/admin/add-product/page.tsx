"use client"

import { useState } from "react"

export default function AddProduct(){

const [name,setName] = useState("")
const [price,setPrice] = useState("")
const [category,setCategory] = useState("men")
const [image,setImage] = useState<File | null>(null)

const uploadImage = async()=>{

 if(!image) return ""

 const formData = new FormData()
 formData.append("file",image)

 const res = await fetch("/api/upload",{
  method:"POST",
  body:formData
 })

 const data = await res.json()

 return data.url

}

const addProduct = async()=>{

 const imageUrl = await uploadImage()

 await fetch("/api/products",{
  method:"POST",
  headers:{
   "Content-Type":"application/json"
  },
  body:JSON.stringify({
   name,
   price:Number(price),
   image:imageUrl,
   category
  })
 })

 alert("Product Added")

}

return(

<div className="p-10 max-w-xl">

<h1 className="text-3xl mb-6">
Add Product
</h1>

<input
className="w-full p-3 bg-black border mb-4"
placeholder="Product Name"
onChange={(e)=>setName(e.target.value)}
/>

<input
className="w-full p-3 bg-black border mb-4"
placeholder="Price"
type="number"
onChange={(e)=>setPrice(e.target.value)}
/>

<select
className="w-full p-3 bg-black border mb-4"
onChange={(e)=>setCategory(e.target.value)}
>

<option value="men">Men</option>
<option value="women">Women</option>

</select>

<input
type="file"
onChange={(e)=>setImage(e.target.files?.[0] || null)}
className="mb-4"
/>

<button
onClick={addProduct}
className="bg-yellow-500 px-5 py-3"
>
Add Product
</button>

</div>

)

}