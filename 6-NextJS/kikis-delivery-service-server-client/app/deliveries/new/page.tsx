import { revalidatePath } from "next/cache"
import { createDelivery } from "@/lib/services/deliveriesService"
import { addDelivery } from "@/app/actions"

export default function NewDeliveryPage() {
   

    return (
        <main>
            <h2>New delivery</h2>
            <form action={addDelivery}>
                <input name="pickup" placeholder="pickup" />
                <input name="destination" placeholder="destination" />
                <button type="submit">Create request</button>
            </form>
        </main>
    )
}