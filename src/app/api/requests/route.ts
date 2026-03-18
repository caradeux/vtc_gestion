import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"
import { z } from "zod"

const requestSchema = z.object({
    name: z.string().min(2),
    phone: z.string(),
    zone: z.string(),
    segment: z.string(),
    serviceRequested: z.string(),
    message: z.string().optional(),
})

export async function POST(req: Request) {
    try {
        const body = await req.json()
        const validated = requestSchema.safeParse(body)

        if (!validated.success) {
            return NextResponse.json({ error: "Invalid data" }, { status: 400 })
        }

        const newRequest = await prisma.serviceRequest.create({
            data: {
                name: validated.data.name,
                phone: validated.data.phone,
                zone: validated.data.zone,
                segment: validated.data.segment,
                serviceRequested: validated.data.serviceRequested,
                message: validated.data.message,
            }
        })

        return NextResponse.json({
            success: true,
            id: newRequest.id,
            message: "Solicitud recibida correctamente"
        })

    } catch (error) {
        console.error("API Request Error:", error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}
