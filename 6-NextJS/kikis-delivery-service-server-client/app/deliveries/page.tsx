import { getAllDeliveries } from "@/lib/services/deliveriesService"
import DeliveryFilter from "./DeliveryFilter"


export default async function DeliveriesPage() {
    const deliveries = await getAllDeliveries()

    return (
        <main>
            <h2>All deliveries</h2>
            <DeliveryFilter deliveries={deliveries} />
        </main>
    )
}