import path from "node:path"
import fs from "node:fs"
import Database from "better-sqlite3"

const databasePath = process.env.DATABASE_PATH
if (!databasePath) {
    throw new Error("DATABASE_PATH is missing in .env")
}

fs.mkdirSync(path.dirname(databasePath), { recursive: true })

const db = new Database(databasePath)
db.pragma("journal_mode = WAL")

export default db
