import { getDeliveryById } from "@/lib/services/deliveriesService"
import { notFound } from "next/navigation"
import Link from "next/link"
type DeliveryPageProps = {
    params: Promise<{ id: string }>
}
export default async function DeliveryPage({ params }: DeliveryPageProps) {
    const { id } = await params
    const delivery = await getDeliveryById(id)

    if (!delivery) notFound()

    return (
        <main>
            <h2>Delivery #{delivery.id}</h2>
            <p>Pickup: {delivery.pickup}</p>
            <p>Destination: {delivery.destination}</p>
            <p>Status: {delivery.status}</p>
            <Link href="/deliveries">← Back to all deliveries</Link>
        </main>
    )
}