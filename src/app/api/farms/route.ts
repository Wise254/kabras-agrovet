import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { z } from "zod";

const farmSchema = z.object({
  name: z.string().min(2, "Farm name is required"),
  size: z.number().min(0.1, "Size must be greater than 0"),
  sizeUnit: z.string().default("acres"),
  county: z.string().min(2, "County is required"),
});

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const result = farmSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: result.error.issues[0].message }, { status: 400 });
    }

    const { name, size, sizeUnit, county } = result.data;

    const farm = await prisma.farm.create({
      data: {
        name,
        size,
        sizeUnit,
        county,
        userId: session.userId as string,
      },
    });

    return NextResponse.json({ success: true, farm }, { status: 201 });
  } catch (error) {
    console.error("Farm creation error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const farms = await prisma.farm.findMany({
      where: { userId: session.userId as string },
      include: { crops: true, livestock: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ farms });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}