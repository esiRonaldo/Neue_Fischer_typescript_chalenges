"use server"

import { createSnippet } from "@/lib/services/snippetsService"
import { revalidatePath } from "next/cache"

export async function addSnippet(formData: FormData) {
    const title = formData.get("title")
    const language = formData.get("language")
    const description = formData.get("description")
    const code = formData.get("code")

    if (
        typeof title !== "string" ||
        typeof language !== "string" ||
        typeof description !== "string" ||
        typeof code !== "string"
    ) {
        throw new Error("All fields are required")
    }

    await createSnippet({ title, language, description, code })
    revalidatePath("/snippets")
}
