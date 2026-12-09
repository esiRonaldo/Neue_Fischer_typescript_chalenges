import { getAllDeliveries } from "@/lib/services/deliveriesService"
import DeliveryFilter from "./DeliveryFilter"


export default function DeliveriesPage() {
    const deliveries = getAllDeliveries()

    return (
        <main>
            <h2>All deliveries</h2>
            <DeliveryFilter deliveries={deliveries} />
        </main>
    )
}