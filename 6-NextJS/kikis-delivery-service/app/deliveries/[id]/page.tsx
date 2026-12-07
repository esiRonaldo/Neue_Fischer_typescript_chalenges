import { getDeliveryById } from "@/lib/services/deliveriesService"
import { notFound } from "next/navigation"

type DeliveryPageProps = {
    params: Promise<{ id: string }>
}
export default async function DeliveryPage({ params }: DeliveryPageProps) {
    const { id } = await params
    const delivery = getDeliveryById(id)

    if (!delivery) notFound()

    return (
        <main>
            <h2>Delivery #{delivery.id}</h2>
            <p>PickUp: {delivery.pickup}</p>
            <p>destination: {delivery.destination}</p>
            <p>status: {delivery.status}</p>
        </main>
    )
}