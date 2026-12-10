import { Badge } from "@/components/ui/badge"
import type { DeliveryStatus } from "@/lib/services/deliveriesService"

const statusVariant = {
    active: "default",
    accepted: "secondary",
    denied: "destructive",
    fulfilled: "outline",
} as const satisfies Record<DeliveryStatus, string>

export function StatusBadge({ status }: { status: DeliveryStatus }) {
    return <Badge variant={statusVariant[status]}>{status}</Badge>
}