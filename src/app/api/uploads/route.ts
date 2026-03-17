import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"
import { v4 as uuid } from "uuid"

export async function POST(req:Request){

 const data = await req.formData()
 const file:any = data.get("file")

 const bytes = await file.arrayBuffer()
 const buffer = Buffer.from(bytes)

 const filename = uuid()+"-"+file.name

 const filepath = path.join(process.cwd(),"public/uploads",filename)

 fs.writeFileSync(filepath,buffer)

 return NextResponse.json({
  url:"/uploads/"+filename
 })

}