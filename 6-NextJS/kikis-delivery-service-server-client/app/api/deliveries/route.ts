import { getAllDeliveries } from "@/lib/services/deliveriesService";

export async function GET() {
    const deliveries = getAllDeliveries()
    return Response.json(deliveries)
}