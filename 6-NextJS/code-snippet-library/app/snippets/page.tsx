import Link from "next/link"
import { getAllSnippets } from "@/lib/services/snippetsService"
import { buttonVariants } from "@/components/ui/button"
import SnippetFilter from "./SnippetsFilter"

export default async function SnippetsPage() {
    const snippets = await getAllSnippets()

    return (
        <main className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Snippets</h1>
                <Link href="/snippets/new" className={buttonVariants()}>
                    New snippet
                </Link>
            </div>
            <SnippetFilter snippets={snippets} />
        </main>
    )
}