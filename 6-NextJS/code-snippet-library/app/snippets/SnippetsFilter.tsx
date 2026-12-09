"use client"

import { useState } from "react"
import Link from "next/link"
import type { Snippet } from "@/lib/services/snippetsService"

export default function SnippetFilter({ snippets }: { snippets: Snippet[] }) {
    const [language, setLanguage] = useState("all")

    const languages = [...new Set(snippets.map((snippet) => snippet.language))]

    const visible =
        language === "all"
            ? snippets
            : snippets.filter((snippet) => snippet.language === language)

    return (
        <div>
            <label>
                Language{" "}
                <select value={language} onChange={(event) => setLanguage(event.target.value)}>
                    <option value="all">All</option>
                    {languages.map((lang) => (
                        <option key={lang} value={lang}>
                            {lang}
                        </option>
                    ))}
                </select>
            </label>
            <ul>
                {visible.map((snippet) => (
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
        </div>
    )
}