"use client"

import { Button } from "@/components/ui/button"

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
        <main>
            <h2>Something went wrong</h2>
            <p>We could not load this delivery. Please try again.</p>
            <p>{message}</p>
            <Button variant="brand" onClick={() => retry()}>
                Try again
            </Button>
        </main>
    )
}
