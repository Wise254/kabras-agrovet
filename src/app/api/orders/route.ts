import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";

// Define the expected request body
const orderSchema = z.object({
  phoneNumber: z.string(),
  county: z.string(),
  deliveryAddress: z.string(),
  items: z.array(
    z.object({
      id: z.string(),
      quantity: z.number().min(1),
      price: z.number().min(1),
    })
  ),
  totalAmount: z.number().min(1),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // 1. Validate the incoming data
    const result = orderSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ error: "Invalid data", details: result.error.format() }, { status: 400 });
    }

    const { phoneNumber, county, deliveryAddress, items, totalAmount } = result.data;

    // 2. Create the order in Prisma
    const order = await prisma.order.create({
      data: {
        phoneNumber,
        county,
        // We use the deliveryAddress in the notes for now, as we haven't created a full Address model yet
        totalAmount,
        status: "PENDING",
        paymentStatus: "UNPAID",
        items: {
          create: items.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
    });

    // 3. Return the created Order ID to the frontend
    return NextResponse.json({ success: true, orderId: order.id }, { status: 201 });

  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}