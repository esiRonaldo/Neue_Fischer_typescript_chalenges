"use client"

import { useState } from "react"
import type { DeliveryRequest } from "@/lib/services/deliveriesService"
import { DeliveryCard } from "@/components/delivery-card"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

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
                        <DeliveryCard delivery={delivery} />
                    </li>
                ))}
            </ul>
        </div>
    )
}
