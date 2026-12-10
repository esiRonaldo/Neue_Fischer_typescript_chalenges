import { getAllDeliveries } from "@/lib/services/deliveriesService"
import DeliveryFilter from "./DeliveryFilter"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"


export default async function DeliveriesPage() {
    const deliveries = await getAllDeliveries()

    return (
        <main>
            <h2>All deliveries</h2>
            <Link href='/deliveries/new' className={buttonVariants()}>
                New delivery
            </Link>
            <DeliveryFilter deliveries={deliveries} />
        </main>
    )
}