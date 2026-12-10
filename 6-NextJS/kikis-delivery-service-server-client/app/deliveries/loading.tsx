import { Card, CardAction, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
    return (
        <main className="space-y-6" aria-busy="true">
            <p className="sr-only">Loading deliveries...</p>

            <div className="flex items-center justify-between">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-8 w-28 rounded-lg" />
            </div>

            <div className="grid gap-2">
                <Skeleton className="h-4 w-12" />
                <Skeleton className="h-8 w-48 rounded-lg" />
            </div>

            <ul className="space-y-4">
                {[1, 2, 3].map((item) => (
                    <li key={item}>
                        <Card>
                            <CardHeader className="gap-2">
                                <Skeleton className="h-5 w-56" />
                                <Skeleton className="h-4 w-24" />
                                <CardAction>
                                    <Skeleton className="h-5 w-16 rounded-full" />
                                </CardAction>
                            </CardHeader>
                        </Card>
                    </li>
                ))}
            </ul>
        </main>
    )
}
