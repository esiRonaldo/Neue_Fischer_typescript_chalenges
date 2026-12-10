import {
    Card,
    CardAction,
    CardContent,
    CardFooter,
    CardHeader,
} from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
    return (
        <main className="mx-auto max-w-md" aria-busy="true">
            <p className="sr-only">Loading delivery...</p>

            <Card>
                <CardHeader className="gap-2">
                    <Skeleton className="h-8 w-40" />
                    <Skeleton className="h-4 w-64" />
                    <CardAction>
                        <Skeleton className="h-5 w-16 rounded-full" />
                    </CardAction>
                </CardHeader>

                <CardContent className="grid gap-4">
                    {[1, 2].map((item) => (
                        <div key={item} className="flex items-center gap-3">
                            <Skeleton className="size-9 rounded-full" />
                            <div className="grid gap-1.5">
                                <Skeleton className="h-3 w-16" />
                                <Skeleton className="h-4 w-28" />
                            </div>
                        </div>
                    ))}
                </CardContent>

                <CardFooter>
                    <Skeleton className="h-8 w-44 rounded-lg" />
                </CardFooter>
            </Card>
        </main>
    )
}
