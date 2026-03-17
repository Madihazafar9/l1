import { prisma } from "@/lib/prisma"

export default async function ProductDetail({params}:any){

const product = await prisma.product.findUnique({
 where:{id:params.id}
})

if(!product){
 return <div className="p-10">Product Not Found</div>
}

return(

<div className="p-10 grid grid-cols-2 gap-10">

<img
src={product.image}
className="w-full h-125 object-cover"
/>

<div>

<h1 className="text-4xl mb-4">
{product.name}
</h1>

<p className="text-2xl mb-6">
${product.price}
</p>

<button className="bg-yellow-500 px-6 py-3">
Add To Cart
</button>

</div>

</div>

)

}