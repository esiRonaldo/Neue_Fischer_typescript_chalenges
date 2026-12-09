import Link from "next/link"

export default function Home() {
    return (
        <main>
            <h1>Code Snippet Library</h1>
            <Link href="/snippets">Browse all snippets</Link>
        </main>
    )
}
