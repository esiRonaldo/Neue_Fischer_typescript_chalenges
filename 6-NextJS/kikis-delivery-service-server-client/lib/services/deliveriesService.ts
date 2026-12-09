import db from "@/lib/db"

export type DeliveryStatus = "active" | "accepted" | "denied" | "fulfilled"

export type DeliveryRequest = {
    id: string
    pickup: string
    destination: string
    status: DeliveryStatus
}

type DeliveryRow = {
    id: number
    pickup: string
    destination: string
    status: DeliveryStatus
}

function mapDelivery(row: DeliveryRow): DeliveryRequest {
    return {
        id: String(row.id),
        pickup: row.pickup,
        destination: row.destination,
        status: row.status,
    }
}

export async function getAllDeliveries(): Promise<DeliveryRequest[]> {
    const rows = db.prepare("SELECT * FROM deliveries").all() as DeliveryRow[]
    return rows.map(mapDelivery)
}

export async function getDeliveryById(id: string): Promise<DeliveryRequest | null> {
    const row = db.prepare("SELECT * FROM deliveries WHERE id = ?").get(id) as DeliveryRow | undefined
    return row ? mapDelivery(row) : null
}

export async function createDelivery(input: Pick<DeliveryRequest, 'pickup' | 'destination'>): Promise<DeliveryRequest> {
    const row = db.prepare(`INSERT INTO deliveries (pickup, destination, status)
        VALUES (?, ?, 'active')
        RETURNING *`)
        .get(input.pickup, input.destination) as DeliveryRow
    return mapDelivery(row) 
}