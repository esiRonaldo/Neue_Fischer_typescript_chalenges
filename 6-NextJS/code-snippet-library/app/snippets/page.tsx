import { getAllSnippets } from "@/lib/services/snippetsService";
import Link from "next/link"
import SnippetFilter from "./SnippetsFilter";

export default function SnippetsPage() {
    const snippets = getAllSnippets()

    return (
         <main>
            <h1>Snippets</h1>
            <SnippetFilter snippets={snippets} />
        </main>
    )
}