export async function register() {
    if (process.env.NEXT_RUNTIME === "nodejs") {
        const { default: db } = await import("./lib/db")

        db.exec(`
            CREATE TABLE IF NOT EXISTS deliveries (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                pickup TEXT NOT NULL,
                destination TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'active'
            )
        `)

        const { count } = db
            .prepare("SELECT COUNT(*) AS count FROM deliveries")
            .get() as { count: number }

        if (count === 0) {
            db.exec(`
                INSERT INTO deliveries (pickup, destination, status) VALUES
                    ('Bakery', 'Clock Tower', 'active'),
                    ('Harbour', 'Hillside Cafe', 'accepted'),
                    ('Bookshop', 'Lighthouse', 'denied'),
                    ('Market Square', 'Train Station', 'fulfilled')
            `)
        }
    }
}
