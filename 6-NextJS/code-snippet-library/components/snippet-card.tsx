import Link from "next/link"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import type { Snippet } from "@/lib/services/snippetsService"

export function SnippetCard({ snippet }: { snippet: Snippet }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    <Link href={`/snippets/${snippet.id}`} className="underline-offset-4 hover:underline">
                        {snippet.title}
                    </Link>
                </CardTitle>
                <CardDescription>{snippet.description}</CardDescription>
                <CardAction>
                    <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs">
                        {snippet.language}
                    </span>
                </CardAction>
            </CardHeader>
            <CardContent>
                <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-sm">
                    <code>{snippet.code}</code>
                </pre>
            </CardContent>
        </Card>
    )
}