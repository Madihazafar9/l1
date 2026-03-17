export default function ProductCard({product}:any){

 return(

<div className="bg-gray-900 p-4 rounded">

<img
 src={product.image}
 className="w-full h-60 object-cover"
/>

<h2 className="mt-3 font-bold">
{product.name}
</h2>

<p>${product.price}</p>

</div>
 )
}