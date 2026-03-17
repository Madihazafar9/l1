import { prisma } from "@/lib/prisma"
import ProductCard from "@/components/ProductCard"
import { Product } from "@/lib/products"

export default async function CategoryPage({params}:any){

 const products = await prisma.product.findMany({
  where:{
   category:params.category
  }
 })

 return(

<div className="p-10">

<h1 className="text-3xl mb-8 capitalize">
{params.category} Products
</h1>

<div className="grid grid-cols-4 gap-6">

{products.map((p: Product)=>(
<ProductCard key={p.id} product={p}/>
))}

</div>

</div>

 )
}