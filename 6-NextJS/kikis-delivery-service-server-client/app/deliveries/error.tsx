"use client"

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
            <button onClick={() => retry()}>Try again</button>
        </main>
    )
}
