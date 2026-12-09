import db from "@/lib/db";

export type Snippet = {
    id: string;
    title: string;
    language: string;
    description: string;
    code: string;
};

type SnippetRow = Omit<Snippet, "id"> & { id: number };

function mapSnippet(row: SnippetRow): Snippet {
    return { ...row, id: String(row.id) };
}

export async function getAllSnippets(): Promise<Snippet[]> {
    const rows = db.prepare("SELECT * FROM snippets ORDER BY id").all() as SnippetRow[];
    return rows.map(mapSnippet);
}

export async function getSnippetById(id: string): Promise<Snippet | null> {
    const row = db.prepare("SELECT * FROM snippets WHERE id = ?").get(id) as SnippetRow | undefined;
    return row ? mapSnippet(row) : null;
}

export async function createSnippet(input: Omit<Snippet, "id">): Promise<Snippet> {
    const row = db
        .prepare(
            `INSERT INTO snippets (title, language, description, code)
            VALUES (?, ?, ?, ?)
            RETURNING *`
        )
        .get(input.title, input.language, input.description, input.code) as SnippetRow;
    return mapSnippet(row);
}
