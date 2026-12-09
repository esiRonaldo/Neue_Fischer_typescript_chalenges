import { createSnippet } from "@/lib/services/snippetsService"
import { revalidatePath } from "next/cache"

export default function NewSnippetPage() {
    async function addSnippet(formData: FormData) {
        "use server"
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

        createSnippet({ title, language, description, code })
        revalidatePath("/snippets")
    }

    return (
        <main>
            <h1>New snippet</h1>
            <form action={addSnippet}>
                <p>
                    <label>Title <input name="title" required /></label>
                </p>
                <p>
                    <label>Language <input name="language" required /></label>
                </p>
                <p>
                    <label>Description <input name="description" required /></label>
                </p>
                <p>
                    <label>Code <textarea name="code" rows={8} cols={60} required /></label>
                </p>
                <button type="submit">Add snippet</button>
            </form>
        </main>
    )
}
