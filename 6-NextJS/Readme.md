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