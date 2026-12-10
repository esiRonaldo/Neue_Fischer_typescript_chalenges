"use client"

import { useState } from "react"
import { SnippetCard } from "@/components/snippet-card"
import type { Snippet } from "@/lib/services/snippetsService"

import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

export default function SnippetFilter({ snippets }: { snippets: Snippet[] }) {
    const [language, setLanguage] = useState("all")
    const languages = [...new Set(snippets.map((snippet) => snippet.language))]
    const items = [
        { label: "All", value: "all" },
        ...languages.map((lang) => ({ label: lang, value: lang })),
    ]

    const visible =
        language === "all"
            ? snippets
            : snippets.filter((snippet) => snippet.language === language)

    return (
        <div className="space-y-6">
            <div className="grid gap-2">
                <Label htmlFor="language">Language</Label>
                <Select
                    items={items}
                    value={language}
                    onValueChange={(value) => setLanguage(value ?? "all")}
                >
                    <SelectTrigger id="language" className="w-48">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {items.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                                {item.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <ul className="space-y-4">
                {visible.map((snippet) => (
                    <li key={snippet.id}>
                        <SnippetCard snippet={snippet} />
                    </li>
                ))}
            </ul>
        </div>
    )
}