"use client"

import { useState } from "react"
import Link from "next/link"
import type { DeliveryRequest } from "@/lib/services/deliveriesService"
import { ArrowRight } from "lucide-react"
import {
    Card,
    CardAction,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { StatusBadge } from "@/components/status-badge"

const statusItems = [
    { label: "All", value: "all" },
    { label: "Active", value: "active" },
    { label: "Accepted", value: "accepted" },
    { label: "Denied", value: "denied" },
    { label: "Fulfilled", value: "fulfilled" },
]

export default function DeliveryFilter({
    deliveries,
}: {
    deliveries: DeliveryRequest[]
}) {
    const [status, setStatus] = useState("all")

    const visible =
        status === "all"
            ? deliveries
            : deliveries.filter((delivery) => delivery.status === status)

    return (
        <div className="space-y-6">
            <div className="grid gap-2">
                <Label htmlFor="status">Status</Label>
                <Select
                    items={statusItems}
                    value={status}
                    onValueChange={(value) => setStatus(value ?? "all")}
                >
                    <SelectTrigger id="status" className="w-full max-w-48">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {statusItems.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                                {item.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <ul className="space-y-4">
                {visible.map((delivery) => (
                    <li key={delivery.id}>
                        <Card className="relative transition-shadow hover:shadow-md hover:ring-brand/40 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-brand">
                            <CardHeader>
                                <CardTitle>
                                    <Link
                                        href={`/deliveries/${delivery.id}`}
                                        className="flex items-center gap-2 outline-none transition-colors after:absolute after:inset-0 group-hover/card:text-brand dark:group-hover/card:text-brand-muted"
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
                    </li>
                ))}
            </ul>
        </div>
    )
}
