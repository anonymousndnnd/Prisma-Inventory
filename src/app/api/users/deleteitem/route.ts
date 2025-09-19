import { NextRequest,NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

// connect();


const prisma=new PrismaClient()

interface InventoryItem {
  _id: string,
  image: string;
  title: string;
  amount: number;
  quantity: number;
}

export async function POST(request:NextRequest){
  try {
    const reqBody=await request.json()
    const {id:itemId}=reqBody
    const item = await prisma.inventoryItemSchema.findUnique({
      where: { id: itemId },
    });
    if (!item) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }
    
    //Deleting an item from inventory
    await prisma.inventoryItemSchema.delete({
      where: { id: itemId },
    });
     return NextResponse.json({ message: "Item deleted successfully" });
    
  } catch (error) {
      console.error("Error deleting item:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}