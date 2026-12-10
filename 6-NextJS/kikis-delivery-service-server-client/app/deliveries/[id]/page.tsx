import { getDeliveryById } from "@/lib/services/deliveriesService"
import { notFound } from "next/navigation"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/status-badge"

type DeliveryPageProps = {
    params: Promise<{ id: string }>
}

export default async function DeliveryPage({ params }: DeliveryPageProps) {
    const { id } = await params
    const delivery = await getDeliveryById(id)

    if (!delivery) notFound()

    return (
        <main className="space-y-6">
            <Link href="/deliveries" className={buttonVariants({ variant: "brand" })}>
                <ArrowLeft />
                Back to all deliveries
            </Link>

            <Card>
                <CardHeader>
                    <CardTitle className="text-xl">Delivery #{delivery.id}</CardTitle>
                </CardHeader>
                <CardContent>
                    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
                        <dt className="text-muted-foreground">Pickup</dt>
                        <dd>{delivery.pickup}</dd>

                        <dt className="text-muted-foreground">Destination</dt>
                        <dd>{delivery.destination}</dd>

                        <dt className="text-muted-foreground">Status</dt>
                        <dd>
                            <StatusBadge status={delivery.status} />
                        </dd>
                    </dl>
                </CardContent>
            </Card>
        </main>
    )
}