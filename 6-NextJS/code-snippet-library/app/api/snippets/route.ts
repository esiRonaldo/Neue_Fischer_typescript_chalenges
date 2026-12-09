import { createSnippet, getAllSnippets } from "@/lib/services/snippetsService"
import { revalidatePath } from "next/cache"

export async function GET() {
    return Response.json(await getAllSnippets())
}

export async function POST(request: Request) {
    let body: unknown
    try {
        body = await request.json()
    } catch {
        return Response.json({ error: "Invalid JSON" }, { status: 400 })
    }

    const { title, language, description, code } = (body ?? {}) as Record<string, unknown>

    if (
        typeof title !== "string" ||
        typeof language !== "string" ||
        typeof description !== "string" ||
        typeof code !== "string"
    ) {
        return Response.json(
            { error: "title, language, description and code are required" },
            { status: 400 }
        )
    }

    const snippet = await createSnippet({ title, language, description, code })
    revalidatePath("/snippets")
    return Response.json(snippet, { status: 201 })
}
