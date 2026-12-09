import { getAllSnippets } from "@/lib/services/snippetsService";
import Link from "next/link"
import SnippetFilter from "./SnippetsFilter";

export default async function SnippetsPage() {
    const snippets = await getAllSnippets()

    return (
         <main>
            <h1>Snippets</h1>
            <SnippetFilter snippets={snippets} />
        </main>
    )
}