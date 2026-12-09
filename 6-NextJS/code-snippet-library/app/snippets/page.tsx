import { getAllSnippets } from "@/lib/services/snippetsService";
import Link from "next/link"

export default function SnippetsPage() {
    const snippets = getAllSnippets()

    return (
        <main>
            <h1>Snippets</h1>
            <ul>
                {snippets.map(snippet => (
                    <li key={snippet.id}>
                        <h2>
                            <Link href={`/snippets/${snippet.id}`}>{snippet.title}</Link>
                        </h2>
                        <p>{snippet.language}</p>
                        <p>{snippet.description}</p>
                        <pre>
                            <code>{snippet.code}</code>
                        </pre>
                    </li>
                ))}
            </ul>
        </main>
    )
}