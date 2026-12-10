"use client"

import Link from "next/link"
import { RotateCcw, TriangleAlert } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

export default function DeliveryError({
    error,
    retry,
}: {
    error: unknown
    retry: () => void
}) {
    const message =
        error instanceof Error ? error.message : "Something went wrong."

    return (
        <main className="mx-auto max-w-md">
            <Card>
                <CardHeader>
                    <span className="mb-2 flex size-10 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                        <TriangleAlert className="size-5" />
                    </span>
                    <CardTitle>
                        <h2>Something went wrong</h2>
                    </CardTitle>
                    <CardDescription>
                        We could not load this delivery. Please try again.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <p className="rounded-lg bg-muted px-3 py-2 font-mono text-xs text-muted-foreground">
                        {message}
                    </p>
                </CardContent>

                <CardFooter className="justify-end gap-2">
                    <Link href="/" className={cn(buttonVariants({ variant: "outline" }))}>
                        Go home
                    </Link>
                    <Button variant="brand" onClick={() => retry()}>
                        <RotateCcw />
                        Try again
                    </Button>
                </CardFooter>
            </Card>
        </main>
    )
}
