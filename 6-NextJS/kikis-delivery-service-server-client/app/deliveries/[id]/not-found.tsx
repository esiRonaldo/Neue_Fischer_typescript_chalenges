import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import {
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export default function DeliveryNotFound() {
    return (
        <main className="mx-auto max-w-md">
            <Card>
                <CardHeader>
                    <CardTitle>
                        <h2>Delivery not found</h2>
                    </CardTitle>
                    <CardDescription>That delivery request does not exist.</CardDescription>
                </CardHeader>
                <CardFooter>
                    <Link href="/deliveries" className={buttonVariants({ variant: "brand" })}>
                        <ArrowLeft />
                        Back to all deliveries
                    </Link>
                </CardFooter>
            </Card>
        </main>
    )
}
