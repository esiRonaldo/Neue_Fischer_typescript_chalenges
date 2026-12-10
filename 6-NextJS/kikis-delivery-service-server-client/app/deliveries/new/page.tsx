import Link from "next/link"
import { addDelivery } from "@/app/actions"
import { Button, buttonVariants } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export default function NewDeliveryPage() {
    return (
        <main className="mx-auto max-w-md">
            <form action={addDelivery}>
                <Card>
                    <CardHeader>
                        <CardTitle>
                            <h2>New delivery</h2>
                        </CardTitle>
                        <CardDescription>
                            Tell Kiki where to pick up the parcel and where it should go.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="grid gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="pickup">Pickup</Label>
                            <Input id="pickup" name="pickup" placeholder="e.g. Bakery" required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="destination">Destination</Label>
                            <Input
                                id="destination"
                                name="destination"
                                placeholder="e.g. Clock Tower"
                                required
                            />
                        </div>
                    </CardContent>

                    <CardFooter className="justify-end gap-2">
                        <Link href="/deliveries" className={cn(buttonVariants({ variant: "outline" }))}>
                            Cancel
                        </Link>
                        <Button type="submit" variant="brand">
                            Create request
                        </Button>
                    </CardFooter>
                </Card>
            </form>
        </main>
    )
}
