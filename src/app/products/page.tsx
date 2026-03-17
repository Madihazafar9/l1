import { getProducts } from "@/lib/products"
import ProductCard from "@/components/ProductCard"

export default async function ProductsPage(){

 const products = await getProducts()

 return(

<div className="p-10">

<h1 className="text-3xl font-bold mb-8">
All Products
</h1>

<div className="grid grid-cols-4 gap-6">

{products.map((product)=>(
<ProductCard key={product.id} product={product}/>
))}

</div>

</div>

 )
}