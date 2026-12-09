import { createDelivery, getAllDeliveries } from "@/lib/services/deliveriesService";

export async function GET() {
    const deliveries = await getAllDeliveries()
    return Response.json(deliveries)
}

export async function POST(request: Request) {
    const body = await request.json()

    if (typeof body?.pickup !== "string" || typeof body?.destination !== "string") {
        return Response.json({ error: "pickup and destination are required" }, { status: 400 })
    }

    const delivery = await createDelivery({ pickup: body.pickup, destination: body.destination })
    return Response.json(delivery, { status: 201 })
}
