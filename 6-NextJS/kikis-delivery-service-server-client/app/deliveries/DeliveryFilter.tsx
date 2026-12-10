"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"
import Link from "next/link"
import type { DeliveryRequest } from "@/lib/services/deliveriesService"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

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
        <div>
            <Select items={statusItems} value={status} onValueChange={(value) => setStatus(value ?? 'all')}>
                <SelectTrigger className="w-full max-w-48">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {statusItems.map(item => (
                        <SelectItem key={item.value} value={item.value}>
                            {item.label}
                        </SelectItem>
                    ))}

                </SelectContent>
            </Select>

            <ul>
                {visible.map((delivery) => (
                    <li key={delivery.id}>
                        <Card>
                            <CardHeader>
                                <CardTitle>
                                    <Link href={`/deliveries/${delivery.id}`}>
                                        {delivery.pickup} → {delivery.destination}
                                    </Link>
                                </CardTitle>
                            </CardHeader>
                            <CardContent>Status: {delivery.status}</CardContent>
                        </Card>
                    </li>
                ))}
            </ul>
        </div>
    )
}