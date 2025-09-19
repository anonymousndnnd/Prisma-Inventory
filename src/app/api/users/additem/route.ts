import { NextRequest,NextResponse } from "next/server";

import jwt from "jsonwebtoken"

import { PrismaClient } from "@prisma/client";

// connect();


const prisma=new PrismaClient()

export async function POST(request:NextRequest) {
  try {
    const reqBody=await request.json()
    const {image,title,amount,quantity}=reqBody

    // one more verification of user 
    const token=request.cookies.get("token")?.value || ""
    const decodedToken=jwt.verify(token,process.env.SECRET_KEY!)  as jwt.JwtPayload;
    const userId=decodedToken.id
    const user = await prisma.userSchema.findUnique({
      where: { id: userId },
    });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    //adding an item in Inventory
    await prisma.inventoryItemSchema.create({
      data: {
        image,
        title,
        amount,
        quantity,
        userId, 
      },
    });
    return NextResponse.json({ message: "Item added to inventory" }, { status: 200 });

  } catch (error) {
    console.error("Error adding inventory item:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}