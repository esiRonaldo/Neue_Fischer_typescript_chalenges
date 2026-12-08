import { getAllDeliveries } from "@/lib/services/deliveriesService"

export default function DeliveriesPage() {
    const deliveries = getAllDeliveries()

    return (
        <main>
            <h2>All deliveries</h2>
            <ul>
                {deliveries.map((delivery) => (
                    <li key={delivery.id}>
                        {delivery.pickup} → {delivery.destination} ({delivery.status})
                    </li>
                ))}
            </ul>
        </main>
    )
}
