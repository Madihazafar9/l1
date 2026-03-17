import { getProducts } from "@/lib/products"
import ProductCard from "@/components/ProductCard"
import Slideshow from "@/components/Slideshow"

export default async function HomePage() {

 const products = await getProducts()

 return (

<div className="p-10">

<Slideshow />

<h1 className="text-3xl font-bold mt-10 mb-6">
Latest Products
</h1>

<div className="grid grid-cols-4 gap-6">

{products.map((p)=>(
<ProductCard key={p.id} product={p}/>
))}

</div>

</div>
 )
}