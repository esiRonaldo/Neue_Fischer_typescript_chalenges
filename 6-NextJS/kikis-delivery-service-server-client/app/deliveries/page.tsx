import { getAllDeliveries } from "@/lib/services/deliveriesService"
import DeliveryFilter from "./DeliveryFilter"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"


export default async function DeliveriesPage() {
    const deliveries = await getAllDeliveries()

    return (
        <main className="space-y-6">
            <div className="flex items-center justify-between">
                <h2>All deliveries</h2>
                <Link href='/deliveries/new' className={buttonVariants({ variant: "brand" })}>
                    New delivery
                </Link>
            </div>
            <DeliveryFilter deliveries={deliveries} />
        </main>
    )
}