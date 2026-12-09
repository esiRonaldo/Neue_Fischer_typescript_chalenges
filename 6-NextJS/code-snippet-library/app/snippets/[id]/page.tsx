import { getSnippetById } from "@/lib/services/snippetsService"
import { notFound } from "next/navigation"
import Link from "next/link"

type SnippetPageProps = {
    params: Promise<{ id: string }>
}

export default async function SnippetPage({ params }: SnippetPageProps) {
    const { id } = await params
    const snippet = await getSnippetById(id)

    if (!snippet) notFound()

    return (
        <main>
            <h1>{snippet.title}</h1>
            <p>Language: {snippet.language}</p>
            <p>{snippet.description}</p>
            <pre>
                <code>{snippet.code}</code>
            </pre>
            <Link href="/snippets">← Back to all snippets</Link>
        </main>
    )
}