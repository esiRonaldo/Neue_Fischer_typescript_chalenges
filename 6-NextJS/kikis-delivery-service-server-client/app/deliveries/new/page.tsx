import { addDelivery } from "@/app/actions"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"


export default function NewDeliveryPage() {


    return (
        <main>
            <h2>New delivery</h2>
            <form action={addDelivery}>
                <Label htmlFor="pickup">Pickup</Label>
                <Input id="pickup" name="pickup" />
                <Label htmlFor="destination">Destination</Label>
                <Input name="destination" placeholder="destination" />
                <Button type="submit" variant='brand'>Create request</Button>
            </form>
        </main>
    )
}