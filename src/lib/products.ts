import { prisma } from "./prisma"

export type Product = {
 id: string
 name: string
 price: number
 image: string
 category: string
 createdAt: Date
}

// Get all products
export async function getProducts(): Promise<Product[]> {

 const products = await prisma.product.findMany({
  orderBy: {
   createdAt: "desc"
  }
 })

 return products
}

// Get single product
export async function getProduct(id: string): Promise<Product | null> {

 const product = await prisma.product.findUnique({
  where: { id }
 })

 return product
}

// Get products by category
export async function getProductsByCategory(category: string): Promise<Product[]> {

 const products = await prisma.product.findMany({
  where: {
   category
  },
  orderBy:{
   createdAt:"desc"
  }
 })

 return products
}