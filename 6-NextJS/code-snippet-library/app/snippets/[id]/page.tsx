import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { getSnippetById } from "@/lib/services/snippetsService"
import { buttonVariants } from "@/components/ui/button"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

type SnippetPageProps = {
    params: Promise<{ id: string }>
}

export default async function SnippetPage({ params }: SnippetPageProps) {
    const { id } = await params
    const snippet = await getSnippetById(id)

    if (!snippet) notFound()

    return (
        <main>
            <Card>
                <CardHeader>
                    <CardTitle>
                        <h1 className="text-2xl font-semibold">{snippet.title}</h1>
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
                <CardFooter>
                    <Link href="/snippets" className={cn(buttonVariants({ variant: "outline" }))}>
                        <ArrowLeft />
                        Back to all snippets
                    </Link>
                </CardFooter>
            </Card>
        </main>
    )
}