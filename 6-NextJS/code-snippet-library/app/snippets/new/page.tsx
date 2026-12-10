import Link from "next/link"
import { addSnippet } from "@/app/actions"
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
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

export default function NewSnippetPage() {
    return (
        <main className="mx-auto max-w-xl">
            <form action={addSnippet}>
                <Card>
                    <CardHeader>
                        <CardTitle>
                            <h1 className="text-2xl font-semibold">New snippet</h1>
                        </CardTitle>
                        <CardDescription>Save a piece of code you want to reuse.</CardDescription>
                    </CardHeader>

                    <CardContent className="grid gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="title">Title</Label>
                            <Input id="title" name="title" required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="language">Language</Label>
                            <Input id="language" name="language" placeholder="e.g. TypeScript" required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="description">Description</Label>
                            <Input id="description" name="description" required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="code">Code</Label>
                            <Textarea id="code" name="code" className="min-h-40 font-mono" required />
                        </div>
                    </CardContent>

                    <CardFooter className="justify-end gap-2">
                        <Link href="/snippets" className={cn(buttonVariants({ variant: "outline" }))}>
                            Cancel
                        </Link>
                        <Button type="submit">Add snippet</Button>
                    </CardFooter>
                </Card>
            </form>
        </main>
    )
}