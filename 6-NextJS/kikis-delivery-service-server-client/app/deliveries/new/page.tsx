import { addDelivery } from "@/app/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function NewDeliveryPage() {
    return (
        <main className="space-y-6">
            <h2>New delivery</h2>
            <form action={addDelivery} className="grid max-w-sm gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="pickup">Pickup</Label>
                    <Input id="pickup" name="pickup" />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="destination">Destination</Label>
                    <Input id="destination" name="destination" />
                </div>
                <Button type="submit" variant="brand" className="w-fit">
                    Create request
                </Button>
            </form>
        </main>
    )
}
