export async function register() {
    if (process.env.NEXT_RUNTIME === "nodejs") {
        const { default: db } = await import("./lib/db")
        const { seedSnippets } = await import("./lib/seedSnippets")

        db.exec(`
            CREATE TABLE IF NOT EXISTS snippets (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                language TEXT NOT NULL,
                description TEXT NOT NULL,
                code TEXT NOT NULL
            )
        `)

        const { count } = db
            .prepare("SELECT COUNT(*) AS count FROM snippets")
            .get() as { count: number }

        if (count === 0) {
            const insert = db.prepare(
                "INSERT INTO snippets (title, language, description, code) VALUES (?, ?, ?, ?)"
            )
            for (const snippet of seedSnippets) {
                insert.run(snippet.title, snippet.language, snippet.description, snippet.code)
            }
        }
    }
}
