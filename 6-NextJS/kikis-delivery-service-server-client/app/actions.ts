'use server'

import { createDelivery } from "@/lib/services/deliveriesService"
import { revalidatePath } from "next/cache"

export async function addDelivery(formData: FormData) {
    const pickup = formData.get('pickup')
    const destination = formData.get('destination')

    if (typeof pickup !== 'string' || typeof destination !== 'string') {
        throw new Error('Pickup and destination are required')
    }

    await createDelivery({ pickup, destination })
    revalidatePath("/deliveries")
}