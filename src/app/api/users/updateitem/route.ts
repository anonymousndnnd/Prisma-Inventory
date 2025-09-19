import { NextRequest,NextResponse } from "next/server";


import { PrismaClient } from "@prisma/client";

// connect();


const prisma=new PrismaClient()

export async function POST(request:NextRequest) {
  try {
    const reqBody=await request.json()
    const {image,title,amount,quantity,id}=reqBody
    const item = await prisma.inventoryItemSchema.findUnique({
      where: { id: id },
    });
    if (!item){
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }
    
    // Update fields
    await prisma.inventoryItemSchema.update({
      where: { id: id },
      data: {
        image,
        title,
        amount,
        quantity,
      },
    });
    return NextResponse.json({ message: "Item Updated Successfully" }, { status: 200 });
  } catch (error) {
      console.error("Error adding inventory item:", error);
      return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

