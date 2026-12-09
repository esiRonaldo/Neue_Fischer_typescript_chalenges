import { addSnippet } from "@/app/actions"

export default function NewSnippetPage() {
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
