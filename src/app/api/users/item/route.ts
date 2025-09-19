import { NextRequest,NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

// connect();


const prisma=new PrismaClient()

export async function POST(request:NextRequest) {
  try {
    const reqBody=await request.json()
    const {id:itemId}=reqBody
    console.log("Received itemId:", itemId);
    //findthe item based on the 
    if (!itemId) {
      return NextResponse.json({ error: "Item ID is required" }, { status: 400 });
    }
   const item = await prisma.inventoryItemSchema.findUnique({
      where: { id: itemId },
    });
    if (!item) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }
    // // .id we are using is an syntax in mongoose to find an id 
    // const item = user.inventory.id(itemId);
    return NextResponse.json({ item });
  } 
   catch (error) {
    console.error("Error finding item:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

