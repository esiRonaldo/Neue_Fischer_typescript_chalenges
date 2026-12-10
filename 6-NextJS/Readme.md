# Next.js App Router - Challenges
Translate this file ↗
Code Along
These challenges build the Kiki’s Delivery Service app one route at a time. Start from a fresh Next.js 16 project created with the App Router and TypeScript, and use the starter data below so every challenge works from the same set of delivery requests.

Project scaffolding
Create a new next app project:

npx create-next-app@latest kikis-delivery-service

You will first be asked whether to use the recommended defaults. Choose No, customize settings, then answer as follows:

TypeScript: Yes
Linter: None
React Compiler: No
Tailwind CSS: No
src/ directory: No
App Router: Yes
Cache Components: No
Customize import alias: Yes → @/*
Include AGENTS.md: No (or Yes if you want it; either works for this session)
Agent feedback: No
Turbopack is already the default bundler, so there is no separate Turbopack prompt.

After that, remove the unneeded boilerplate from app/page.tsx as well as app/layout.tsx.

Starter data
Create a mock deliveries service in the lib/services/deliveriesService.ts file:

export type DeliveryStatus = "active" | "accepted" | "denied" | "fulfilled";

export type DeliveryRequest = {
  id: string;
  pickup: string;
  destination: string;
  status: DeliveryStatus;
};

const deliveries: DeliveryRequest[] = [
  { id: "1", pickup: "Bakery", destination: "Clock Tower", status: "active" },
  {
    id: "2",
    pickup: "Harbour",
    destination: "Hillside Cafe",
    status: "accepted",
  },
  { id: "3", pickup: "Bookshop", destination: "Lighthouse", status: "denied" },
  {
    id: "4",
    pickup: "Market Square",
    destination: "Train Station",
    status: "fulfilled",
  },
];

export function getAllDeliveries(): DeliveryRequest[] {
  return deliveries;
}

export function getDeliveryById(id: string): DeliveryRequest | null {
  return deliveries.find((d) => d.id === id) || null;
}

The welcome page
Create the / route. Update app/page.tsx into a short welcome screen: a heading, one sentence about the service, and a link to /deliveries. You can optionally highlight the first delivery from getAllDeliveries() as a featured request. A plain <a href="/deliveries"> is fine for now; you will switch to next/link later.

The deliveries list
Create the /deliveries route. Add app/deliveries/page.tsx that calls getAllDeliveries() and renders every request, showing its pickup, destination, and status. Confirm that visiting /deliveries shows all four requests.

Delivery detail with a dynamic route
Add a dynamic route so each request has its own page at /deliveries/<id>.

Create an [id] folder inside deliveries with its own page.tsx
Read the id from params, remembering that params is a Promise and must be awaited
Find the matching request with getDeliveryById and show its details
If nothing matches, call notFound() from next/navigation
Add content to the root layout
Add a title bar to the root layout, with the title “Kiki’s Delivery Service”.

Add a header element with a nested h1 that says “Kiki’s Delivery Service” to the Root Layout component
Loading and error states
Add the special files to the deliveries segment.

Add a loading.tsx that shows a loading message while the page is being prepared
Add an error.tsx that shows a fallback when rendering fails, with a button that calls retry
Remember that error.tsx must start with "use client", and type the props as error: unknown and retry: () => void
Add a not-found.tsx next to the detail page so missing ids show a dedicated 404 UI
Keep missing ids on notFound(), not a normal throw. Students do not need to leave a throw in their code
💡 Coach note: The starter service helpers are synchronous, so loading.tsx will not visibly appear unless a page awaits something slow. To demo streaming in class, temporarily delay the list or detail page (for example await new Promise((resolve) => setTimeout(resolve, 2000))) before calling the service, then remove the delay afterwards. Demo error.tsx live the same way: briefly add throw new Error("Boom") in the detail page, show the boundary, then remove it.

Link deliveries to their details page
Replace plain anchors with next/link.

Add a <Link> on each list item to /deliveries/<id>
Add a <Link> on the detail page back to /deliveries
Replace the welcome page <a href="/deliveries"> with a <Link> as well
Use a custom font
Add a custom font to the Root Layout component, using the next/font package.

Import the Cherry_Bomb_One font from next/font/google
Configure it with weight: "400", subsets: ["latin"], and a variable such as "--font-cherry-bomb"
Apply cherryBomb.variable on the root <html> (or <body>) via className
In a <style> tag or CSS file, set the header h1 to font-family: var(--font-cherry-bomb)
Use next/image
Add a courier image on the welcome page.

Put an image file at public/kiki.png (any placeholder image is fine for the exercise)
Import Image from next/image and render it with src="/kiki.png", an alt text, and explicit width and height
Stretch / homework: Code Snippet Library
Build a second small app on your own time. The snippets are stored for now in an array on the server. You will build the snippet listing page as well as the details page for each snippet.

Scaffold a fresh Next.js project with the same setup answers as before, then store the snippets in a service file at lib/services/snippetsService.ts:

export type Snippet = {
  id: string;
  title: string;
  language: string;
  description: string;
  code: string;
};

const snippets: Snippet[] = [
  {
    id: "1",
    title: "CSS Grid Areas",
    language: "CSS",
    description: "Create a grid with named areas.",
    code: ".grid-container {\n  display: grid;\n  grid-template-areas:\n    'header header header'\n    'sidebar content content'\n    'footer footer footer'; \n  grid-gap: 10px;\n  background-color: #2196F3;\n  padding: 10px;\n}",
  },
  {
    id: "2",
    title: "Range of numbers",
    language: "JavaScript",
    description: "Build an array from a start value up to an end value.",
    code: "const range = (start, end) =>\n  Array.from({ length: end - start }, (_, i) => start + i);",
  },
  {
    id: "3",
    title: "Group by key",
    language: "TypeScript",
    description: "Turn a list into buckets keyed by one of its fields.",
    code: "function groupBy(items, key) {\n  return items.reduce((acc, item) => {\n    (acc[item[key]] ??= []).push(item);\n    return acc;\n  }, {});\n}",
  },
];

export function getAllSnippets(): Snippet[] {
  return snippets;
}

export function getSnippetById(id: string): Snippet | null {
  return snippets.find((snippet) => snippet.id === id) || null;
}

With the data in place, build the rest of the project:

Render a list of every snippet at /snippets, showing each one’s title, language, and description. Put the code inside a <pre> as well as <code> element so the line breaks and indentation survive.
Add a dynamic route at /snippets/<id> for the detail page of a single snippet. Read the id from params (await the Promise), look the snippet up with getSnippetById, and show its full details. Call notFound() when no snippet matches.
Use the Link component to connect the pages: each snippet in the list links to its detail page, and the detail page links back to the list.
Load a monospace font such as JetBrains_Mono for the code, and a separate body font such as Inter for everything else, both from next/font/google. Prefer className and/or variable from next/font (there is no layout fontFamily prop).
Keep all styling in a single <style> tag inside the root layout. Set the body and heading typography there, and apply the monospace font to pre and code so the snippets read like code. (The real styling of the frontend is part of a future session.)

#Next.js Server vs Client - Challenges
Translate this file ↗
Code Along
The code along continues the Kiki’s Delivery Service app: a Next.js 16 project with the App Router and TypeScript, the deliveriesService, and the /, /deliveries, and /deliveries/[id] routes. Each challenge adds one piece of the server/client picture on top of that app.

Filter the Deliveries with a Client Component
The deliveries list is a server component, so it cannot filter itself in response to a click. Add a client component that can.

Create a DeliveryFilter component with "use client" at the top of the file
Give it a deliveries prop typed as DeliveryRequest[], and a piece of state for the selected status
Render a <select> with one option per status plus an “All” option, and show only the deliveries that match the selected status
In the /deliveries page, read the deliveries on the server as before, then pass them to <DeliveryFilter> as a prop
Confirm that changing the dropdown filters the list without a page reload
Add a “New Delivery” Form with a Server Function
Customers need a way to create a request. Add a form whose submit handler runs on the server.

Add a createDelivery function to the deliveriesService that accepts a pickup and a destination, gives the new request a generated id and a status of "active", pushes it onto the array, and returns it
Create a /deliveries/new route with a page.tsx
In that page, define an inline server function ("use server" as the first line of the function body) that reads pickup and destination from its FormData, checks that both are strings, calls createDelivery, and then calls revalidatePath("/deliveries")
Render a <form> whose action is that server function, with text inputs named pickup and destination and a submit button
Submit the form, then visit /deliveries and confirm the new request appears
Move the Server Function into Its Own File
Refactor the form so its submit handler lives in a shared file, the way you would when a client component needs to call it.

Create app/actions.ts with "use server" at the top, and move the addDelivery function there as a named export
Import addDelivery into the page and pass it to the form’s action
Confirm the form still works exactly as before
Expose the Deliveries as an API Route
Add an HTTP endpoint so a client outside your UI could read the deliveries.

Create app/api/deliveries/route.ts with an exported GET function that reads all deliveries and returns them with Response.json
Create app/api/deliveries/[id]/route.ts with a GET function that awaits params, looks the delivery up by id, returns it as JSON, and returns a 404 when no delivery matches
Visit /api/deliveries and /api/deliveries/1 in the browser and confirm you get JSON back, then visit /api/deliveries/999 and confirm you get a 404
Back the App with SQLite
Replace the in-memory array with a real database so requests survive a restart.

Install better-sqlite3 and its types:
npm install better-sqlite3
npm install -D @types/better-sqlite3

Add DATABASE_PATH=data/kikis.sqlite to .env, and add data/ to .gitignore
Create lib/db.ts that reads DATABASE_PATH, creates the parent folder if needed, opens the database with better-sqlite3, enables WAL mode, and exports the client
Add instrumentation.ts at the project root that creates the deliveries table if it does not exist yet. Load lib/db.ts with await import() inside a process.env.NEXT_RUNTIME === "nodejs" check, not with an import at the top of the file
Seed the table once with the starter data (run the inserts manually, or insert them in register only when the table is empty):
CREATE TABLE IF NOT EXISTS deliveries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pickup TEXT NOT NULL,
  destination TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active'
);

INSERT INTO deliveries (pickup, destination, status) VALUES
  ('Bakery', 'Clock Tower', 'active'),
  ('Harbour', 'Hillside Cafe', 'accepted'),
  ('Bookshop', 'Lighthouse', 'denied'),
  ('Market Square', 'Train Station', 'fulfilled');

Rewrite getAllDeliveries, getDeliveryById, and createDelivery in the deliveriesService as async functions that query SQLite with prepared statements (? placeholders) instead of the array. Map integer id values to strings so the existing routes keep working
Add await wherever the app calls these functions. The pages built on the mock call them without it, so the welcome page, the list, and the detail page need an await (and an async page component) now
Confirm the list, the detail pages, the filter, and the form all still work, then restart the dev server and confirm a delivery you created is still there
Bonus: Code Snippet Library
Continue your Code Snippet Library: the Next.js project with the snippetsService, a /snippets list, and a /snippets/[id] detail page. Add interactivity, a way to create snippets, an endpoint, and a database, the same steps as in the code along.

Filter Snippets by Language
Create a client component with "use client" that takes the snippets as a prop and holds the selected language in state
Render a <select> listing each language that appears in the data, plus an “All” option, and show only the snippets matching the selection
Pass the snippets into it from the /snippets page, which stays a server component
Add a “New Snippet” Form
Add a createSnippet function to the snippetsService that accepts a title, language, description, and code, assigns an id, adds the snippet, and returns it
Create a /snippets/new route with a form whose action is a server function
Read the four fields from FormData, call createSnippet, and call revalidatePath("/snippets")
Move the server function into an app/actions.ts file once it works inline
Add a Snippets API Route
Create app/api/snippets/route.ts with a GET that returns every snippet as JSON
Create app/api/snippets/[id]/route.ts with a GET that returns one snippet by id, or a 404 when it is missing
Add a POST to app/api/snippets/route.ts that reads a snippet from the request body, creates it, and returns it with status 201
Back the Library with SQLite
Create a snippets table:
CREATE TABLE IF NOT EXISTS snippets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  language TEXT NOT NULL,
  description TEXT NOT NULL,
  code TEXT NOT NULL
);

Add DATABASE_PATH=data/snippets.sqlite to .env and create the db client in lib/db.ts with better-sqlite3
Rewrite the snippetsService functions as async functions that query SQLite with prepared statements, and add await where the pages call them
Confirm the list, detail pages, filter, form, and API routes all work against the database, and that snippets persist across a restart

# Next.js Tailwind and shadcn - Challenges
Translate this file ↗
Code Along
These challenges continue the Kiki’s Delivery Service app: a Next.js 16 App Router project with TypeScript, the deliveriesService backed by SQLite, /deliveries, /deliveries/[id], /deliveries/new, the DeliveryFilter client component, and app/actions.ts.

Add Tailwind to the Project
The app has no Tailwind set up yet. Add it so utility classes work everywhere.

Install tailwindcss, @tailwindcss/postcss, and postcss
Create postcss.config.mjs in the root and register the @tailwindcss/postcss plugin as an object entry
Replace the contents of app/globals.css with a single @import "tailwindcss"; line
Add className="text-3xl text-red-500" to a heading and confirm it changes in the browser
Define a Brand Token
Register a custom color before bringing in shadcn, so you know the @theme mechanism on its own.

Add an @theme block under the Tailwind import with --color-brand and --color-brand-muted
Use bg-brand somewhere in the app and confirm the color appears
Set Up shadcn/ui
Bring in shadcn so you can use their components.

Run npx shadcn@latest init from the project root and answer its prompts (Base UI is the default; keep it)
Look at what changed: the new components.json, the CSS variables and @theme inline bridge added to globals.css, and lib/utils.ts re-exporting cn
Re-add your brand tokens if init overwrote them
Confirm the app still runs and looks the same, since nothing has been added to a page yet
Replace Bare Elements with shadcn Components
Swap the plain HTML elements for shadcn components, styling the app properly.

Add the components you need: npx shadcn@latest add button card select input label
Render each delivery inside a Card, using CardHeader, CardTitle, and CardContent
Style the link to /deliveries/new with buttonVariants() on a Next.js <Link> (do not wrap Link in Button). If the deliveries page has no such link yet, add one
In the DeliveryFilter client component, replace the native <select> with shadcn’s Select, passing an items array plus value and onValueChange wired to the existing state (fall back to "all" when onValueChange passes null)
In the new-delivery form, replace the inputs with Input and Label, keeping the name attributes the server function in app/actions.ts reads
Confirm the filter still filters and the form still creates a delivery
Add a Custom Button Variant
Use the fact that you own the component code to add a brand variant.

Open components/ui/button.tsx and find the list of variants inside buttonVariants
Add a brand variant that uses your bg-brand and hover:bg-brand-muted tokens
Use <Button variant="brand"> somewhere in the app and confirm it renders with your color
Add Dark Mode
Finish by letting the app switch between light and dark. shadcn already wrote the dark color values during init, so this is about adding a way to turn them on.

Install next-themes
Create a client ThemeProvider component that wraps next-themes’s provider, as in the shadcn dark mode guide
Wrap the app in ThemeProvider in app/layout.tsx, with attribute="class", and add suppressHydrationWarning on the <html> tag
Add a client button somewhere in the layout that toggles between light and dark using the useTheme hook
Confirm every shadcn component and the cards switch when you toggle, without any extra styling work. Your brand color stays the same, because --color-brand has a single value in @theme
Bonus: Code Snippet Library
This continues the Code Snippet Library: a Next.js project with the snippetsService backed by SQLite, a /snippets list, a /snippets/[id] detail page, a /snippets/new form, and a client component that filters by language.

Set up Tailwind exactly as in the Kiki’s challenge: install the packages, add postcss.config.mjs, and replace globals.css with the Tailwind import
Run npx shadcn@latest init, then add button card select input label
Render each snippet in a Card
Style the link to /snippets/new with buttonVariants() on a <Link>, and add the link if the list page has none yet
Replace the native language <select> in the filter client component with shadcn’s Select, using items, value, and onValueChange (with a fallback for null)
Replace the form fields with Input and Label, keeping the name attributes intact
Browse the component catalogue and see what else you can add to style your app