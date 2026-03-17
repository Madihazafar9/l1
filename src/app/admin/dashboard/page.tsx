"use client"

import { useEffect, useState } from "react"

export default function Dashboard(){

 const [products,setProducts] = useState<any[]>([])

 const fetchProducts = async()=>{

 const res = await fetch("/api/products")
 const data = await res.json()

 setProducts(data)

 }

 useEffect(()=>{
 fetchProducts()
 },[])

 const deleteProduct = async(id:string)=>{

 await fetch("/api/products/"+id,{
  method:"DELETE"
 })

 fetchProducts()

 }

 return(

<div className="p-10">

<h1 className="text-3xl mb-6">
Admin Dashboard
</h1>

<table className="w-full">

<thead>

<tr className="border-b">

<th>Name</th>
<th>Price</th>
<th>Delete</th>

</tr>

</thead>

<tbody>

{products.map((p)=>(

<tr key={p.id} className="border-b">

<td>{p.name}</td>
<td>${p.price}</td>

<td>

<button
onClick={()=>deleteProduct(p.id)}
className="bg-red-500 px-3 py-1"
>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

 )
}