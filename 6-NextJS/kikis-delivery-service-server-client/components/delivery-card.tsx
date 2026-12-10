import Link from "next/link"
import { ArrowRight } from "lucide-react"
import {
    Card,
    CardAction,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { StatusBadge } from "@/components/status-badge"
import type { DeliveryRequest } from "@/lib/services/deliveriesService"

export function DeliveryCard({ delivery }: { delivery: DeliveryRequest }) {
    return (
        <Card className="relative transition-shadow hover:shadow-md hover:ring-brand/40 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-brand">
            <CardHeader>
                <CardTitle>
                    <Link
                        href={`/deliveries/${delivery.id}`}
                        className="flex items-center gap-2 capitalize outline-none transition-colors after:absolute after:inset-0 group-hover/card:text-brand dark:group-hover/card:text-brand-muted"
                    >
                        {delivery.pickup}
                        <ArrowRight className="size-4 text-muted-foreground" />
                        {delivery.destination}
                    </Link>
                </CardTitle>
                <CardDescription>Delivery #{delivery.id}</CardDescription>
                <CardAction>
                    <StatusBadge status={delivery.status} />
                </CardAction>
            </CardHeader>
        </Card>
    )
}
