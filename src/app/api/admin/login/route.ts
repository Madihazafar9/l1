import { NextResponse } from "next/server"

export async function POST(req:Request){

 const body = await req.json()

 const email = process.env.ADMIN_EMAIL
 const password = process.env.ADMIN_PASSWORD

 if(body.email === email && body.password === password){

  return NextResponse.json({success:true})

 }

 return NextResponse.json(
  {error:"Invalid credentials"},
  {status:401}
 )

}