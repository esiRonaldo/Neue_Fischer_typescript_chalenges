import { getDeliveryById } from "@/lib/services/deliveriesService"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, MapPin, Package } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { StatusBadge } from "@/components/status-badge"

type DeliveryPageProps = {
    params: Promise<{ id: string }>
}

export default async function DeliveryPage({ params }: DeliveryPageProps) {
    const { id } = await params
    const delivery = await getDeliveryById(id)

    if (!delivery) notFound()

    const stops = [
        { label: "Pickup", place: delivery.pickup, Icon: Package },
        { label: "Destination", place: delivery.destination, Icon: MapPin },
    ]

    return (
        <main className="mx-auto max-w-md">
            <Card>
                <CardHeader>
                    <CardTitle>
                        <h2>Delivery #{delivery.id}</h2>
                    </CardTitle>
                    <CardDescription>Route and current status of this request.</CardDescription>
                    <CardAction>
                        <StatusBadge status={delivery.status} />
                    </CardAction>
                </CardHeader>

                <CardContent>
                    <ol className="grid gap-4">
                        {stops.map(({ label, place, Icon }) => (
                            <li key={label} className="flex items-center gap-3">
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand dark:text-brand-muted">
                                    <Icon className="size-4" />
                                </span>
                                <div>
                                    <p className="text-xs text-muted-foreground">{label}</p>
                                    <p className="font-medium capitalize">{place}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </CardContent>

                <CardFooter>
                    <Link href="/deliveries" className={buttonVariants({ variant: "brand" })}>
                        <ArrowLeft />
                        Back to all deliveries
                    </Link>
                </CardFooter>
            </Card>
        </main>
    )
}
