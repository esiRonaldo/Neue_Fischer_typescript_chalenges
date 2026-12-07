import { getAllDeliveries } from "@/lib/services/deliveriesService";

export default function DeliveriesPage() {
    const deliveris = getAllDeliveries()

    return (
        <main>
            <h2>All deliveries</h2>
            <ul>
                {deliveris.map(delivery => (
                    <li key={delivery.id}>
                        {delivery.pickup} → {delivery.destination} ({delivery.status})

                    </li>
                ))}
            </ul>
        </main>
    )
}