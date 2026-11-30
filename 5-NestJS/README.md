# NestJS Basics 1 - Challenges
Translate this file ↗
This file starts with a code along. After it come the challenges, written as tickets: a short context, then a box with acceptance criteria, which describe what the result must do, and technical requirements, which name what you have to use. If you get stuck, open the step-by-step help below a ticket.

Code Along: Concerts in a Single File
You build the concert API in a single file and break it on purpose, so that you recognize the error messages when they show up in your own project.

Part 1: Create and Run the Project
Create a single-file project and start it:

npx @nestjs/cli@latest new concerts --minimal --package-manager npm
cd concerts
npm run start:dev

If the CLI asks about observability, answer no. Open src/main.ts. Before you open http://localhost:3000 in the browser, predict what you will see and which method produces it. Then check.

Answer
Hello World!. The request GET / reaches getHello() in AppController, which calls getHello() in AppService.

Part 2: A Concerts Route
Delete AppService and AppController from src/main.ts. Write a ConcertsController that answers GET /concerts with an array containing one concert object with a title and an artist, and register it in AppModule. Try it yourself first, then compare:

Solution
@Controller()
class ConcertsController {
  @Get("concerts")
  findAll() {
    return [{ title: "Late Night Standards", artist: "Mina Okafor Quartet" }];
  }
}

@Module({
  controllers: [ConcertsController],
  providers: [],
})
class AppModule {}

Now break it: remove @Controller() above the class and save. Read the message in the terminal, then put the decorator back.

Part 3: Move the Data into a Service
Add the Concert type and a ConcertsService with two concerts, and inject the service into the controller:

type Genre = "rock" | "jazz" | "classical" | "electronic" | "pop";

type Concert = {
  id: string;
  title: string;
  artist: string;
  venue: string;
  date: Date;
  ticketPrice: number;
  genre: Genre;
};

@Injectable()
class ConcertsService {
  private readonly concerts: Concert[] = [
    {
      id: "0b8c2f1e-3d4a-4c5b-9e6f-7a8b9c0d1e2f",
      title: "Late Night Standards",
      artist: "Mina Okafor Quartet",
      venue: "Jazzkeller Hamburg",
      date: new Date("2026-12-04T20:00:00Z"),
      ticketPrice: 28,
      genre: "jazz",
    },
    {
      id: "5e6f7a8b-9c0d-4e1f-8a2b-3c4d5e6f7a8b",
      title: "Static Bloom Tour",
      artist: "Neon Harbor",
      venue: "Columbiahalle Berlin",
      date: new Date("2027-01-16T19:30:00Z"),
      ticketPrice: 45,
      genre: "electronic",
    },
  ];

  findAll(): Concert[] {
    return this.concerts;
  }
}

@Controller()
class ConcertsController {
  constructor(private readonly concertsService: ConcertsService) {}

  @Get("concerts")
  findAll() {
    return this.concertsService.findAll();
  }
}

@Module({
  controllers: [ConcertsController],
  providers: [ConcertsService],
})
class AppModule {}

Injectable has to be added to the import from @nestjs/common. Check that http://localhost:3000/concerts shows both concerts.

Then break the wiring three times. Predict each outcome before you save, and undo each change before the next one:

Remove ConcertsService from providers.
Remove @Injectable() above ConcertsService.
In tsconfig.json, set emitDecoratorMetadata to false, stop npm run start:dev and start it again. Then request /concerts.
Answer
NestJS stops at startup: “Nest can’t resolve dependencies of the ConcertsController (?). Please make sure that the argument ConcertsService at index [0] is available in the AppModule module.” The entry under providers is what registers a class with the container.
Everything still works. ConcertsService has no dependencies of its own, so NestJS does not need its metadata. A provider with constructor parameters would get undefined for them, and the first request that uses one fails. Keep @Injectable() on every provider, so that adding a dependency later does not break anything.
NestJS starts with a warning that ConcertsController has no decorator metadata, and the request fails with 500 Internal Server Error. Without the parameter types, NestJS does not know what to inject, and this.concertsService is undefined.
List the Threads
The first thing visitors of a discussion board see is the list of threads. Cyber Chat starts there: an API that returns a few sample threads. Creating new threads comes later.

The type and the sample data:

type Thread = {
  id: string;
  title: string;
  author: string;
  body: string;
  createdAt: Date;
};

const sampleThreads: Thread[] = [
  {
    id: "4f5362f7-ee63-495a-8903-8240d95f6625",
    title: "Tabs or spaces, final answer?",
    author: "pixelpirate",
    body: "My team argues about this in every code review. What does your formatter do?",
    createdAt: new Date("2026-11-12T08:15:00Z"),
  },
  {
    id: "733f77d2-f899-4580-8d60-8bac152930c7",
    title: "Why does my useEffect run twice?",
    author: "neonbyte",
    body: "In development, every effect in my React app runs twice. In production, it runs once.",
    createdAt: new Date("2026-11-13T19:42:00Z"),
  },
  {
    id: "43f04043-20cf-4e7a-a430-4cbdf13a5f36",
    title: "Best keyboard for long coding sessions",
    author: "nullpointer",
    body: "My wrists hurt after a full day. Split keyboard, low profile, or something else?",
    createdAt: new Date("2026-11-14T10:05:00Z"),
  },
  {
    id: "ec5074f4-aacf-4f5b-b96b-beb7763d6073",
    title: "Is SQLite enough for a side project?",
    author: "neonbyte",
    body: "I expect maybe a hundred users. Do I really need a database server?",
    createdAt: new Date("2026-11-16T21:30:00Z"),
  },
  {
    id: "1ee0c21f-27cd-4eb3-9bb6-ab1975a77f56",
    title: "Show your terminal setup",
    author: "pixelpirate",
    body: "Prompt, font, color scheme: post a screenshot and tell us what you can't live without.",
    createdAt: new Date("2026-11-17T07:55:00Z"),
  },
];

Challenge
0/5
List the Threads
Acceptance criteria


GET /threads returns the five sample threads as a JSON array

createdAt arrives as an ISO string, for example "2026-11-12T08:15:00.000Z"
Technical requirements


The project comes from nest new --minimal, and ThreadsService and ThreadsController live in src/main.ts, registered in AppModule

The sample threads live in the service, and the controller only calls the service

The controller receives the service through its constructor, without new
Done when
With npm run start:dev running, http://localhost:3000/threads shows the five threads in the browser.

Step by step
Create the project: npx @nestjs/cli@latest new cyber-chat --minimal --package-manager npm. Answer no to observability.
Run cd cyber-chat and npm run start:dev, and check that http://localhost:3000 shows Hello World!.
In src/main.ts, remove AppService and AppController, and add the Thread type from above.
Add ThreadsService with @Injectable(), a private, read-only field threads with the sample data, and a method findAll() that returns it.
Add ThreadsController with @Controller(). It receives ThreadsService as a constructor parameter and has a method with @Get("threads") that returns the result of findAll().
In AppModule, list ThreadsController under controllers and ThreadsService under providers.
Open http://localhost:3000/threads.
Hint
If NestJS stops at startup with “Nest can’t resolve dependencies of the ThreadsController”, check that ThreadsService is listed under providers in AppModule.

Most Active Authors
Moderators want to know who keeps the discussions going. Cyber Chat lists the authors with the number of threads they started, the most active first.

Challenge
0/4
Most Active Authors
Acceptance criteria


GET /threads/authors returns one entry per author with the number of threads they started. For the sample data, that is [{ "author": "neonbyte", "threads": 2 }, { "author": "pixelpirate", "threads": 2 }, { "author": "nullpointer", "threads": 1 }]

Authors with more threads come first, and authors with the same number are sorted alphabetically

GET /threads works as before
Technical requirements


The counting happens in the service, and the controller method only returns the result
Done when
http://localhost:3000/threads/authors shows the array from the first criterion.

Step by step
Add a method getAuthorStats() to ThreadsService.
Count the threads per author in a Map<string, number>: for each thread, read the current count of its author (or 0) and store it increased by one.
Turn the map into an array of objects { author, threads }.
Sort the array: more threads first, and for the same number, alphabetically by author.
In ThreadsController, add a method with @Get("threads/authors") that returns the result of getAuthorStats().
Hint
A compare function can sort by two criteria: b.threads - a.threads || a.author.localeCompare(b.author). When the first difference is 0, || falls back to the second comparison.

Bonus: Filter by Author
Sometimes you only want to read what one person wrote.

Challenge
0/4
Filter by Author
Acceptance criteria


GET /threads?author=neonbyte returns only the threads of neonbyte

Without author, the response contains all threads as before

An author without threads, such as ?author=nobody, returns an empty array
Technical requirements


The filtering happens in the service
Done when
http://localhost:3000/threads?author=pixelpirate shows the two threads of pixelpirate.

Hint
The parameter decorator @Query("author") in front of a method parameter gives you the value from the URL, or undefined when it is missing. The NestJS docs on controllers show @Query() together with the other parameter decorators.

Bonus: Newest First
On a discussion board, new threads belong at the top.

Challenge
0/3
Newest First
Acceptance criteria


GET /threads returns the threads sorted by createdAt, the newest first: “Show your terminal setup” is the first entry, “Tabs or spaces, final answer?” the last

If you solved the bonus “Filter by Author”, the filtered list is sorted the same way
Technical requirements


The sorting happens in the service, and the stored array keeps its original order
Done when
http://localhost:3000/threads starts with “Show your terminal setup”.

Hint
sort() changes the array it is called on, toSorted() returns a sorted copy. createdAt.getTime() turns a date into milliseconds, which you can subtract in a compare function.

# NestJS Basics 2 - Challenges
Translate this file ↗
The challenges are written as tickets: a short context, then a box with acceptance criteria, which describe what the result must do, and technical requirements, which name what you have to use. If you get stuck, open the step-by-step help below a ticket.

Move Cyber Chat into a Full Project
Cyber Chat lives in a single file, and that file grows with every feature. Comments are next, so threads and comments each get a folder and a module of their own.

Challenge
0/5
Move Cyber Chat into a Full Project
Acceptance criteria


GET /threads and GET /threads/authors return the same data as in the single-file version

If you solved the bonus tickets of the single-file version, ?author= and the sorting work as before
Technical requirements


The project comes from nest new, and the threads module, service, and controller come from the Nest CLI

The Thread type lives in src/threads/thread.ts

ThreadsController uses @Controller("threads"), so its route decorators only contain the rest of the path
Done when
npm run start:dev runs without errors, and http://localhost:3000/threads/authors shows the same array as the single-file version.

Step by step
Rename the folder of the single-file project, for example to cyber-chat-single-file, so that the new project can use the name cyber-chat.
Run nest new cyber-chat --package-manager npm. Answer no to observability and keep ESM as the module system.
In the new project, generate the feature: nest g module threads, then nest g service threads, then nest g controller threads.
Create src/threads/thread.ts and move the Thread type there. Add export in front of it.
Move the sample threads and the methods of ThreadsService from the old main.ts into src/threads/threads.service.ts.
Move the handlers into src/threads/threads.controller.ts. Because the controller has the path threads, @Get("threads") becomes @Get(), and @Get("threads/authors") becomes @Get("authors").
Start the project and compare the responses with the single-file version.
Hint
Imports between your own files end in .js, for example import type { Thread } from "./thread.js";.

Open and Read Threads
So far, Cyber Chat only shows the threads it started with. People want to open threads of their own and read a single thread. The threads move into a repository, so the service no longer cares where they are stored.

Challenge
0/7
Open and Read Threads
Acceptance criteria


POST /threads with a JSON body { "title": "...", "author": "...", "body": "..." } creates a thread and answers with status 201 and the new thread, including a generated id and createdAt

GET /threads/:id returns the thread with that ID

GET /threads/:id with an unknown ID answers with status 404

New threads appear in GET /threads and count in GET /threads/authors
Technical requirements


A ThreadsRepository stores the threads in a Map<string, Thread> that starts with the sample threads, and ThreadsService receives it through its constructor

IDs come from randomUUID() from node:crypto, and the server sets createdAt

The 404 comes from a NotFoundException
Done when
After a POST /threads, GET /threads/<new id> returns the new thread, and GET /threads/does-not-exist answers with 404.

Step by step
Add the type ThreadPayload = Pick<Thread, "title" | "author" | "body"> to thread.ts. It describes what a client sends.
Create src/threads/threads.repository.ts with an injectable ThreadsRepository. It holds a Map<string, Thread> filled with the sample threads and offers findAll(), findById(id), and create(payload). create() adds an id from randomUUID() and createdAt: new Date().
Register ThreadsRepository under providers in ThreadsModule.
Let ThreadsService receive the repository through its constructor and use it instead of its own array. Add findById(id), which throws a NotFoundException when the repository returns undefined, and create(payload).
In ThreadsController, add a handler with @Get(":id") and @Param("id"), and one with @Post() and @Body().
Test the POST request with an HTTP client or with curl:

curl -X POST http://localhost:3000/threads -H "Content-Type: application/json" -d '{"title":"Hello","author":"ada","body":"My first thread"}'

Hint
Declare @Get("authors") above @Get(":id"). NestJS checks routes in the order they are declared. Otherwise, GET /threads/authors reaches the :id handler with the ID "authors" and answers with 404.

Comment on Threads
A discussion board without answers is a notice board. Comments get a module of their own, because they have their own data and their own routes.

The type of a comment:

export type Comment = {
  id: string;
  threadId: string;
  author: string;
  body: string;
  createdAt: Date;
};

Challenge
0/7
Comment on Threads
Acceptance criteria


POST /threads/:id/comments with { "author": "...", "body": "..." } creates a comment for that thread and answers with status 201 and the new comment, including id, threadId, and createdAt

POST /threads/:id/comments for an unknown thread answers with status 404

GET /threads/:id returns the thread with an additional field comments, the array of its comments

GET /comments/:id returns a single comment, or 404 for an unknown ID
Technical requirements


A CommentsModule with CommentsController, CommentsService, and a CommentsRepository that stores the comments in a Map<string, Comment>

CommentsModule exports CommentsService, and ThreadsModule imports CommentsModule. ThreadsService uses CommentsService, never CommentsRepository directly.

The Comment type lives in src/comments/comment.ts
Done when
After you post a comment to a thread, GET /threads/<id> shows it in comments, and GET /comments/<comment id> returns it.

Step by step
Generate the comments module, service, and controller with the CLI, and create src/comments/comment.ts with the type above and a CommentPayload = Pick<Comment, "author" | "body">.
Build CommentsRepository like ThreadsRepository, starting with an empty map. It offers findById(id), findByThread(threadId), and create(threadId, payload).
CommentsService uses the repository. Its findById(id) throws a NotFoundException for an unknown ID.
Add CommentsService to the exports of CommentsModule, and CommentsModule to the imports of ThreadsModule.
ThreadsService receives CommentsService as a second constructor parameter. addComment(threadId, payload) first checks with findById that the thread exists, then lets CommentsService create the comment. findById returns the thread together with comments: this.commentsService.findByThread(id).
ThreadsController gets a handler with @Post(":id/comments"), and CommentsController one with @Get(":id").
Hint
Posting a comment belongs to the threads feature, because its route starts with /threads. That is why only ThreadsModule imports CommentsModule. If both modules import each other, the application stops at startup with “ReferenceError: Cannot access ‘ThreadsModule’ before initialization”.

Delete Threads and Comments
Sometimes a thread was a mistake, and deleting it should remove its comments as well. A single comment is different: if it vanished, the comments after it might no longer make sense. A deleted comment therefore stays in place with the text "deleted".

Challenge
0/4
Delete Threads and Comments
Acceptance criteria


DELETE /threads/:id deletes the thread and all of its comments. Afterwards, GET /threads/:id and GET /comments/:id for its comments answer with 404.

DELETE /comments/:id keeps the comment, replaces its body with "deleted", and answers with the changed comment

Both routes answer with status 404 for an unknown ID
Technical requirements


ThreadsService deletes the comments of a thread through CommentsService
Done when
After DELETE /comments/<id>, GET /threads/<thread id> shows the comment with the body "deleted". After DELETE /threads/<id>, the thread and its comments answer with 404.

Step by step
Add delete(id) to ThreadsRepository, returning whether a thread was removed, and deleteByThread(threadId) to CommentsRepository.
In ThreadsService, remove(id) throws a NotFoundException when the repository reports that nothing was removed. Otherwise, it deletes the comments with this.commentsService.deleteByThread(id).
In CommentsService, markDeleted(id) loads the comment (404 if it is missing), stores a copy with body: "deleted", and returns it.
Add a handler with @Delete(":id") to both controllers.
Hint
Map.prototype.delete() returns true if the key existed and false otherwise.

Bonus: Edit a Thread
Typos happen. Authors want to fix the title or the text of a thread without deleting it.

Challenge
0/4
Edit a Thread
Acceptance criteria


PATCH /threads/:id with title, body, or both changes only the fields that were sent and answers with the updated thread

author, id, and createdAt never change, even if the request body contains them

An unknown ID answers with status 404
Technical requirements


The repository gets an update(id, changes) method
Done when
After PATCH /threads/<id> with { "title": "Fixed" }, GET /threads/<id> shows the new title and the old body.

Hint
Copy only title and body from the request body into the changes, and only if they are present. Spreading the whole request body into the thread would let clients overwrite author.

Bonus: Comment Counts
The thread list should show how lively each discussion is.

Challenge
0/3
Comment Counts
Acceptance criteria


Every thread in GET /threads has a field commentCount with the number of its comments

Threads without comments show 0
Technical requirements


ThreadsService gets the numbers through CommentsService
Done when
After two comments on one thread, GET /threads shows "commentCount": 2 for that thread and 0 for the others.

# NestJS TypeORM - Challenges
Translate this file ↗
The challenges are written as tickets: a short context, then a box with acceptance criteria, which describe what the result must do, and technical requirements, which name what you have to use. If you get stuck, open the step-by-step help below a ticket.

Keep Threads After a Restart
Every restart of Cyber Chat erases all threads, because they live in a Map in memory. The threads move into an SQLite database. Comments stay in memory for now and follow in the next ticket.

The database starts empty, so the sample threads are gone. Create threads with POST /threads, or fill the database as shown in the optional section below the ticket.

Challenge
0/6
Keep Threads After a Restart
Acceptance criteria


A thread created with POST /threads is still returned by GET /threads and GET /threads/:id after you restart the server

GET /threads/authors, GET /threads/:id with its comments, and DELETE /threads/:id work as before, including status 404 for unknown IDs

If you solved bonus tickets before, ?author=, the sorting, PATCH /threads/:id, and commentCount work as before
Technical requirements


TypeORM with the better-sqlite3 driver, the database file data/cyber-chat.sqlite, synchronize: true, and autoLoadEntities: true

Thread is an entity in src/threads/thread.entity.ts with a UUID primary key and a createdAt that the database sets

ThreadsService receives Repository<Thread> through @InjectRepository. ThreadsRepository is deleted.
Done when
After a POST /threads, stop and restart the server: GET /threads/<new id> still returns the new thread.

Step by step
Install the packages: npm install @nestjs/typeorm typeorm better-sqlite3.
In AppModule, add TypeOrmModule.forRoot() with type: "better-sqlite3", database: "data/cyber-chat.sqlite", autoLoadEntities: true, and synchronize: true. Add data/ to .gitignore.
Create src/threads/thread.entity.ts with a class Thread: @Entity("threads"), @PrimaryGeneratedColumn("uuid") for id, @Column() for title, author, and body, and @CreateDateColumn() for createdAt. Move ThreadPayload into this file, delete thread.ts, and change the imports from ./thread.js to ./thread.entity.js.
In ThreadsModule, add TypeOrmModule.forFeature([Thread]) to imports, remove ThreadsRepository from providers, and delete its file.
In ThreadsService, inject the repository with @InjectRepository(Thread). Rewrite each method with the repository and make it async: find() for the list, findOneBy({ id }) for a single thread, save(create(payload)) to create one, and delete(id) to delete one. delete() reports in affected whether a row was deleted. Comments still come from CommentsService. If you filter by author, only put author into where when the query parameter is set: TypeORM throws for undefined values in where.
Start the server, create a thread, restart the server, and request the thread again.
Hint
Every repository method returns a Promise. Where a service method uses the result of another one, it needs await. In addComment(), for example, the check that the thread exists only stops a request for a missing thread if you await it.

Optional: Start with Sample Threads
An empty database is the normal start. If you want sample threads to try things out, ThreadsService can insert them when the application starts and the table is still empty. NestJS calls onApplicationBootstrap() once all modules are ready:

// src/threads/threads.service.ts
import { Injectable, OnApplicationBootstrap } from "@nestjs/common";
// ...other imports as before

const sampleThreads: ThreadPayload[] = [
  {
    title: "Tabs or spaces, final answer?",
    author: "pixelpirate",
    body: "My team argues about this in every code review. What does your formatter do?",
  },
  {
    title: "Is SQLite enough for a side project?",
    author: "neonbyte",
    body: "I expect maybe a hundred users. Do I really need a database server?",
  },
];

@Injectable()
export class ThreadsService implements OnApplicationBootstrap {
  // ...constructor and methods as before

  async onApplicationBootstrap(): Promise<void> {
    if ((await this.threads.count()) > 0) return;
    await this.threads.save(this.threads.create(sampleThreads));
  }
}

The database sets createdAt, so all sample threads get the time of the first start.

Store Comments with Their Thread
Threads survive a restart now, their comments don’t. Comments move into the database as well, and the database knows which thread each comment belongs to. That also lets the database delete the comments of a deleted thread.

Challenge
0/6
Store Comments with Their Thread
Acceptance criteria


After a restart, GET /threads/:id still shows the comments of the thread, and GET /comments/:id still returns a single comment with its threadId

DELETE /threads/:id deletes the thread and its comments. Afterwards, GET /comments/:id answers with status 404 for each of them.

POST /threads/:id/comments and DELETE /comments/:id work as before, including status 404 for unknown IDs
Technical requirements


Comment is an entity with a many-to-one relation to Thread, stored in the column threadId. Thread has the other side of the relation in comments.

The database deletes the comments of a thread (onDelete: "CASCADE"). No service deletes them by hand.

GET /threads/:id loads the comments through the relation. CommentsRepository is deleted.
Done when
Post two comments to a thread and restart the server: GET /threads/<id> still shows both. After DELETE /threads/<id>, GET /comments/<comment id> answers with 404.

Step by step
Create src/comments/comment.entity.ts with a class Comment: a UUID id, author, body, and createdAt as in Thread, plus @Column() threadId: string. Move CommentPayload into this file and delete comment.ts.
Add the relation to Comment: a property thread: Relation<Thread> with @ManyToOne(() => Thread, (thread) => thread.comments, { onDelete: "CASCADE" }) and @JoinColumn({ name: "threadId" }).
Add the other side to Thread: a property comments: Relation<Comment[]> with @OneToMany(() => Comment, (comment) => comment.thread).
In CommentsModule, add TypeOrmModule.forFeature([Comment]) to imports, remove CommentsRepository from providers, and delete its file.
In CommentsService, inject Repository<Comment>. create(threadId, payload) saves a comment with threadId. markDeleted(id) loads the comment, sets body to "deleted", and saves it. findByThread() and deleteByThread() are no longer needed. If you show commentCount, count with this.comments.countBy({ threadId }).
In ThreadsService, load a single thread with findOne({ where: { id }, relations: { comments: true }, order: { comments: { createdAt: "ASC" } } }), and remove the call that deleted the comments in remove().
Hint
thread.entity.ts and comment.entity.ts import each other. If the server stops at startup with “ReferenceError: Cannot access ‘Thread’ before initialization”, a relation property is typed without the wrapper. Write Relation<Thread> and Relation<Comment[]>, and import type Relation from "typeorm". Even if the server starts without the wrapper, add it: whether the error appears depends on the order of your imports.

Configure the Database File
The path of the database file is written into the code. The tests you will write later need a database of their own, and on a server the file lives somewhere else. The path moves into an environment variable.

Challenge
0/5
Configure the Database File
Acceptance criteria


With DATABASE_PATH=data/cyber-chat.sqlite in .env, the app uses the same database as before

With a different path in .env, the app starts with a new database in that file

Without DATABASE_PATH, the app does not start, and the error names the missing variable
Technical requirements


@nestjs/config reads .env, and TypeORM gets the path through forRootAsync() and ConfigService

.env is in .gitignore. A committed .env.example lists the variable.
Done when
Change DATABASE_PATH in .env to data/demo.sqlite and restart: the new file appears, and the threads you created before are not in GET /threads.

Step by step
Install the package: npm install @nestjs/config.
Create .env with the line DATABASE_PATH=data/cyber-chat.sqlite, and .env.example with the same line. Add .env to .gitignore.
In AppModule, add ConfigModule.forRoot() to imports, and replace TypeOrmModule.forRoot() with TypeOrmModule.forRootAsync(). It gets imports: [ConfigModule], inject: [ConfigService], and a useFactory that receives the ConfigService and returns the options from before, with database: config.getOrThrow<string>("DATABASE_PATH").
Test the three cases: the same path, another path, and no variable.
Bonus: Track Schema Changes with Migrations
synchronize changes the tables on every start. That is convenient now, but the hosted Cyber Chat should only change its schema through steps that someone has read. Migrations record each change as a file.

Challenge
0/4
Track Schema Changes with Migrations
Acceptance criteria


With an empty database file, npm run migration:run creates the tables threads and comments, and the app starts and works with synchronize: false

npm run migration:revert removes the tables again
Technical requirements


synchronize is false

src/data-source.ts reads the same DATABASE_PATH as the app, and the scripts migration:generate, migration:run, and migration:revert run the CLI on the compiled files in dist/
Done when
Delete the database file, run npm run migration:run, start the app, and create a thread.

Hint
Generate the first migration from an empty database: npm run migration:generate -- src/migrations/CreateThreadsAndComments. If the database already has the tables, TypeORM reports “No changes in database schema were found” and generates nothing.



# NestJS RESTful Design - Challenges
Translate this file ↗
The challenges are written as tickets: a short context, then a box with acceptance criteria, which describe what the result must do, and technical requirements, which name what you have to use. If you get stuck, open the step-by-step help below a ticket.

Test your API with Bruno and keep the requests in a collection inside your Cyber Chat repository. After every change, the runner of the collection sends all of them again.

Reject Invalid Threads and Comments
Cyber Chat stores whatever a client sends. A thread without a title lands in the database, and a client that sends the id of an existing thread overwrites that thread, author included. Every request body gets rules, and requests that break them never reach the database.

Challenge
0/7
Reject Invalid Threads and Comments
Acceptance criteria


POST /threads answers with status 400 when title, author, or body is missing or empty, and message in the response names the field

A title longer than 120 characters, an author longer than 40, or a body longer than 5000 answers with 400

A field the API does not know, such as id or createdAt, answers with 400

POST /threads/:id/comments follows the same rules for author (up to 40 characters) and body (up to 2000 characters)

Valid requests work as before and answer with 201
Technical requirements


CreateThreadDto and CreateCommentDto are classes with class-validator decorators. They replace the types ThreadPayload and CommentPayload.

One ValidationPipe for the whole application, registered in AppModule with whitelist, forbidNonWhitelisted, and transform
Done when
POST /threads with { "title": "", "author": "ada", "body": "Hi" } answers with 400 and the message title should not be empty.

Step by step
Install the packages: npm install class-validator class-transformer @nestjs/mapped-types.
Create src/threads/dto/create-thread.dto.ts with a class CreateThreadDto. Give title, author, and body the decorators @IsString(), @IsNotEmpty(), and @MaxLength() with the limits from the ticket.
Create src/comments/dto/create-comment.dto.ts with a class CreateCommentDto for author and body in the same way.
In the controllers and services, replace ThreadPayload with CreateThreadDto and CommentPayload with CreateCommentDto. Then delete the two types.
In AppModule, add a provider with provide: APP_PIPE (from @nestjs/core) and useValue: new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }).
Add a request to your Bruno collection for each criterion, for example POST /threads with the JSON body { "title": "", "author": "ada", "body": "Hi" }.
Hint
If valid requests fail with messages like property title should not exist, the controller imports the DTO with import type. NestJS needs the class at runtime to validate against it, so use a normal import.

Edit a Thread
Typos happen. Authors want to fix the title or the text of a thread without deleting it, and a change follows the same rules as a new thread. The author of a thread never changes. If your Cyber Chat can edit threads already, rebuild the route with these rules.

Challenge
0/6
Edit a Thread
Acceptance criteria


PATCH /threads/:id with title, body, or both changes only those fields and answers with 200 and the updated thread

A title or body that breaks the rules for new threads answers with 400

author, id, or createdAt in the request body answers with 400

An empty body {} answers with 200 and the unchanged thread

An unknown ID answers with 404
Technical requirements


UpdateThreadDto is derived from CreateThreadDto with the helpers from @nestjs/mapped-types, so every rule exists only once
Done when
After PATCH /threads/<id> with { "title": "Fixed" }, GET /threads/<id> shows the new title and the old body.

Step by step
Create src/threads/dto/update-thread.dto.ts with export class UpdateThreadDto extends PartialType(PickType(CreateThreadDto, ["title", "body"])) {}. PickType keeps title and body with their rules, and PartialType makes both optional. Both come from @nestjs/mapped-types.
Add update(id, dto) to ThreadsService: load the thread with findOneBy({ id }), throw a NotFoundException if it is missing, copy the changes with this.threads.merge(thread, dto), and return this.threads.save(thread).
Add a handler with @Patch(":id") to ThreadsController. It receives the ID with @Param("id") and the changes with @Body() dto: UpdateThreadDto.
Test the five criteria.
Hint
this.threads.update(id, dto) is shorter, but for an empty body TypeORM throws UpdateValuesMissingError, and the client receives 500.

Answer with Public Fields Only
Moderators are going to keep an internal note on threads, for example why they watch a discussion. The note must never reach the API, but right now every column of a thread goes straight into the JSON. The responses get a fixed shape that new columns cannot change.

The new column of the Thread entity:

@Column({ type: "text", nullable: true })
moderationNote: string | null;

Challenge
0/6
Answer with Public Fields Only
Acceptance criteria


No response contains moderationNote, although every thread has the column

A thread in a response has the fields id, title, author, body, and createdAt, and in GET /threads/:id also comments. If your list shows commentCount, it stays.

A comment in a response, alone or inside a thread, has the fields id, threadId, author, body, and createdAt

This holds for every route that returns threads or comments, including POST, PATCH, and DELETE /comments/:id
Technical requirements


ThreadResponseDto and CommentResponseDto declare the public fields with @Expose()

The controllers map with plainToInstance and excludeExtraneousValues: true. The services keep returning entities.
Done when
Before the change, GET /threads/<id> shows "moderationNote": null. Afterwards the field is gone, and the thread and its comments show exactly the fields above.

Step by step
Add moderationNote to Thread. With synchronize, TypeORM adds the column on the next start. Check that GET /threads/<id> now shows "moderationNote": null.
Create src/comments/dto/comment-response.dto.ts with a class CommentResponseDto. Each of its five fields gets @Expose() from class-transformer.
Create src/threads/dto/thread-response.dto.ts with a class ThreadResponseDto: the five fields of a thread with @Expose(), and comments?: CommentResponseDto[] with @Expose() and @Type(() => CommentResponseDto). If you show commentCount, add it with @Expose() as well.
In every handler that returns threads, pass the result of the service through plainToInstance(ThreadResponseDto, result, { excludeExtraneousValues: true }). Handlers that return comments use CommentResponseDto. For an array, the same call returns an array.
Annotate the return type of each of these handlers, for example Promise<ThreadResponseDto>.
GET /threads/authors returns statistics, not threads, and stays as it is. Check every other route.
Hint
If the comments inside a thread arrive as {}, @Type(() => CommentResponseDto) is missing on comments: without it, class-transformer does not know which class the nested objects become.

Status Codes That Tell the Truth
Developers who build clients for Cyber Chat read the status codes, not the bodies. Deleting a thread answers with 200 and an empty body, and a mistyped ID in a URL answers with 404, as if the thread had been deleted. Both mislead their code.

Challenge
0/6
Status Codes That Tell the Truth
Acceptance criteria


DELETE /threads/:id answers with 204 No Content

DELETE /comments/:id keeps answering with 200 and the changed comment

Every route with :id answers with 400 when the ID is not a UUID, for example /threads/abc, and with 404 for a UUID that does not exist

GET /threads/authors works as before
Technical requirements


ParseUUIDPipe checks every :id parameter

The 204 comes from @HttpCode()
Done when
DELETE /threads/<id> answers with 204 and an empty body, and GET /threads/abc answers with 400.

Step by step
Add ParseUUIDPipe to every @Param("id") in ThreadsController and CommentsController: @Param("id", ParseUUIDPipe) id: string.
Put @HttpCode(HttpStatus.NO_CONTENT) on the delete handler of ThreadsController. The handler returns nothing.
Leave DELETE /comments/:id at 200: it answers with the changed comment, so it has a body.
Send the requests in Bruno. It shows the status code next to the response, and a 204 comes without a body.
Hint
If GET /threads/authors suddenly answers with 400 and Validation failed (uuid is expected), the handler with @Get(":id") is declared above @Get("authors").

Bonus: Threads Since a Date
Regular visitors only want to read what is new since their last visit.

Challenge
0/4
Threads Since a Date
Acceptance criteria


GET /threads?since=2026-11-15 returns only the threads created on or after November 15, 2026

A value that is not a date, such as ?since=yesterday, answers with 400

Without since, the list contains all threads as before. If your list supports ?author=, both parameters work together.
Technical requirements


A pipe of your own, ParseDatePipe, implements PipeTransform and turns the query value into a Date
Done when
GET /threads?since=2099-01-01 returns an empty array, and GET /threads?since=yesterday answers with 400.

Hint
transform(value) receives undefined when the URL has no since; return it unchanged. In the service, MoreThanOrEqual(since) from typeorm builds the condition. Like every where value, add it only when it is set. The NestJS docs on custom pipes show the structure of a pipe.


# NestJS Testing - Challenges
Translate this file ↗
This file starts with a code along. After it come the challenges, written as tickets: a short context, then a box with acceptance criteria, which describe what the result must do, and technical requirements, which name what you have to use. If you get stuck, open the step-by-step help below a ticket.

From this session on, every ticket names the tests it needs under Technical requirements.

Code Along: Tests for the Shop
You add the first tests to the shop and break things on purpose, so that you recognize a failing test when it is your own.

Part 1: The First Test and the Type Check
Download the shop and install its packages:

npx ghcd@latest wd-bootcamp/asd-challenges/tree/main/challenges/nestjs-testing/shop
cd shop
npm install

Run npm test. Vitest answers No test files found, exiting with code 1: the shop has no tests yet. Create src/products/dto/create-product.dto.spec.ts with the three tests for CreateProductDto: a valid product, a negative price, and a price of 34.99. Run npm test again.

Now break it. Before you change anything, predict which test fails when you delete @IsInt() from priceInCents in the DTO. Delete it, run the tests, and put the decorator back.

Answer
Only “rejects a price in euros instead of cents” fails, with expected [] to deeply equal [ 'priceInCents' ]. @Min(0) still rejects the negative price.

Next, a type error. Change the return type of invalidFields() to Promise<number[]> and run npm test. Predict the result before you look.

Answer
All three tests pass. Vitest removes the types and never checks them. Add "check": "tsc --noEmit" to the scripts in package.json and run npm run check: it reports Type 'string[]' is not assignable to type 'number[]'. Change the return type back.

Part 2: A Mock That Remembers
Create src/products/products.service.spec.ts with the sandbox for ProductsService, including vi.resetAllMocks(), and the two tests “returns the product with the given ID” and “throws a NotFoundException for an unknown ID”. Run them.

In the second test, delete the line products.findOneBy.mockResolvedValue(null);. Predict: does the test still pass? Then also delete vi.resetAllMocks(); and predict again.

Answer
With the reset, the test still passes: after vi.resetAllMocks(), findOneBy returns undefined, and the service throws as it does for null. Without the reset, findOneBy still returns the product of the first test, and the second test fails with promise resolved "{ id: 'lamp-id', …(2) }" instead of rejecting. Put both lines back.

Part 3: A Database of Their Own
Create test/products.e2e-spec.ts with the setup from AppModule, the helper createUser(), and the test “creates a product and reads it back”. Run npm run test:e2e twice in a row. Predict the result of the second run.

Answer
The first run passes, the second fails with expected 201 "Created", got 409 "Conflict". AppModule still opens data/shop.sqlite, so the user from the first run is still there, and its email is taken.

Give the tests their own database:

Install @nestjs/config and change AppModule so that TypeORM reads the path from DATABASE_PATH with forRootAsync() and getOrThrow().
Create .env with DATABASE_PATH=data/shop.sqlite, an .env.example with the same line, and add .env to .gitignore.
Add env: { DATABASE_PATH: ":memory:" } to the test section of vitest.config.e2e.ts.
Delete data/shop.sqlite and run npm run test:e2e twice. Both runs pass, and the file does not come back.
Pin Down the Thread Rules
Cyber Chat answers more than ten routes, and so far every change is checked by hand, if at all. The rules of the threads service get automated tests first, so that the next refactoring cannot break them unnoticed.

Challenge
0/7
Pin Down the Thread Rules
Acceptance criteria


npm test runs unit tests for the threads service, and all of them pass

If findById() stops throwing for an unknown ID, at least one test fails

If a comment for an unknown thread reaches the comments service, at least one test fails

npm run check passes, and a type error in a test file makes it fail
Technical requirements


The tests create ThreadsService with Test.createTestingModule() and replace its repository and CommentsService with mocks

The mocks are reset before every test, and satisfies checks each mock object against the type it replaces

package.json has the script check with tsc --noEmit
Done when
Run npm test, then let findById() return null for an unknown ID instead of throwing: at least one test turns red. Undo the change.

Step by step
Add "check": "tsc --noEmit" to the scripts in package.json and run npm run check.
Create src/threads/threads.service.spec.ts. Look up which repository methods ThreadsService calls, for example findOne, findOneBy, or existsBy, and create a mock object with a vi.fn() for each of them. Add satisfies Partial<Repository<Thread>>, with Repository imported with import type from "typeorm".
Create a second mock object for the comments service with a vi.fn() for its method create, followed by satisfies Partial<CommentsService>.
In beforeEach, call vi.resetAllMocks(), create the testing module with ThreadsService, { provide: getRepositoryToken(Thread), useValue: ... }, and { provide: CommentsService, useValue: ... }, and get the service with moduleRef.get(ThreadsService).
Test findById() with a repository mock that returns null: await expect(service.findById("unknown")).rejects.toThrow(NotFoundException).
Test addComment() for a thread that does not exist: program the repository mock so the thread is missing, expect a NotFoundException, and check expect(commentsService.create).not.toHaveBeenCalled().
Break each rule on purpose and watch a test fail. Then write a test file with a type error and run npm run check.
Hint
If a test fails with this.threads.findOne is not a function, the service calls a method that your mock does not have. Add it to the mock object. satisfies reports a misspelled name, but not a missing one, because Partial makes every method optional.

Check What the Database Does
The unit tests trust the database: that it deletes the comments of a deleted thread, that a deleted comment stays in its thread, and that the list only filters by author when someone asks for it. Nobody has checked that against SQLite yet.

Challenge
0/7
Check What the Database Does
Acceptance criteria


npm test runs integration tests for the threads module, and all of them pass

A test deletes a thread with a comment and shows that the comment is gone. Without onDelete: "CASCADE", it fails.

A test deletes a single comment and shows that the thread still lists it, with the body "deleted"

A test lists threads with and without an author. If the service passes an author of undefined to TypeORM, it fails.
Technical requirements


The tests import ThreadsModule with TypeOrmModule.forRoot() and SQLite in memory, and they use no mocks

Every test starts with an empty database, and the module is closed after each test

The file name ends in .integration.spec.ts
Done when
Remove onDelete: "CASCADE" from the comment entity and run npm test: the cascade test fails with FOREIGN KEY constraint failed. Undo the change.

Step by step
Create src/threads/threads.service.integration.spec.ts.
In beforeEach, create a testing module that imports TypeOrmModule.forRoot({ type: "better-sqlite3", database: ":memory:", autoLoadEntities: true, synchronize: true }) and ThreadsModule. Keep the module in a variable and close it in afterEach with await moduleRef.close().
Get ThreadsService and CommentsService with moduleRef.get(). ThreadsModule imports CommentsModule, so both are there.
Cascade: create a thread, add a comment, delete the thread, and expect findById() of the comments service to reject with a NotFoundException.
Soft delete: create a thread with a comment, mark the comment as deleted, load the thread, and check its comments with toEqual([expect.objectContaining({ id: ..., body: "deleted" })]).
Filter: create threads of two authors, then check the length of the list with an author and without one.
Hint
Comments created in the same second have the same createdAt, because SQLite stores whole seconds. Don’t test the order of such comments: it is not defined.

Test the API Like a Client
Client developers build on the status codes and the shape of the JSON, and the internal moderation note must never show up in a response again. These promises get tests that talk HTTP. The tests must not touch the threads you create while you develop.

Challenge
0/7
Test the API Like a Client
Acceptance criteria


npm run test:e2e passes, and data/cyber-chat.sqlite stays as it was

A test follows a thread through its life: create it, comment on it, read it with the comment, delete it, and get 404 for the comment

A test stores a moderation note on a thread and shows that neither GET /threads/:id nor GET /threads contains moderationNote

A test shows that GET /threads/abc answers 400 and a UUID that does not exist answers 404

Each test also passes when it runs alone, for example with it.only
Technical requirements


The tests start AppModule unchanged, and vitest.config.e2e.ts sets DATABASE_PATH to :memory:

Each test starts its own application, and the requests go through Supertest
Done when
Run npm run test:e2e twice in a row: both runs pass, and GET /threads on your development server still shows your own threads.

Step by step
Add env: { DATABASE_PATH: ":memory:" } to the test section of vitest.config.e2e.ts.
Create test/threads.e2e-spec.ts. In beforeEach, create a testing module with imports: [AppModule], create the application with createNestApplication(), and call await app.init(). Close it in afterEach.
Import Supertest with import request from "supertest" and type the application as INestApplication<App>, with App from "supertest/types.js".
Life of a thread: POST /threads (expect 201), POST /threads/:id/comments (201), GET /threads/:id (200, with the comment in comments), DELETE /threads/:id (204), GET /comments/:id (404).
Moderation note: create a thread through the API, then write the note directly into the database with app.get<Repository<Thread>>(getRepositoryToken(Thread)) and update(id, { moderationNote: "Watch this one" }). Check both responses with not.toHaveProperty("moderationNote").
Status codes: GET /threads/abc, and GET /threads/<id> with an ID from crypto.randomUUID().
Hint
If the second run fails or your development threads change, the tests still use data/cyber-chat.sqlite. Check that the env entry sits inside test in vitest.config.e2e.ts, and that AppModule reads DATABASE_PATH with ConfigService.

Titles That Say Nothing
Two reports from client developers: a thread whose title is only spaces shows up as an empty line in their list, and changing a title to null answers with a server error. Both are bugs, and this time the tests come first.

Challenge
0/5
Titles That Say Nothing
Acceptance criteria


POST /threads answers 400 when title, author, or body consists only of spaces. Spaces around real text are removed: "  Hi  " is stored as "Hi".

PATCH /threads/:id answers 400 for { "title": null }, { "body": null }, and a title of only spaces. {} still answers 200.

POST /threads/:id/comments answers 400 when author or body consists only of spaces
Technical requirements


Each criterion has an e2e test that you write before the fix: it fails without the fix and passes with it

The rules live in the DTOs, and UpdateThreadDto stays derived from CreateThreadDto
Done when
Stash your DTO changes with git stash: the new tests fail. Bring them back with git stash pop: all tests pass.

Step by step
Write the e2e tests for all three criteria and run them. Note what they get today: 201 for the spaces, 500 for null.
Pass { skipNullProperties: false } as the second argument of PartialType() in UpdateThreadDto. Run the tests: the null cases pass.
Remove the spaces at the start and end of every string field in CreateThreadDto and CreateCommentDto before the validation runs. @IsNotEmpty() then rejects what is left of a title of spaces.
Run all tests, the unit and integration tests included.
Hint
@IsNotEmpty() only rejects "", null, and undefined, so "   " passes. @Transform() from class-transformer changes a value while ValidationPipe turns the body into the DTO, before the validation runs. PickType and PartialType copy it to UpdateThreadDto.

Bonus: Find the Untested Lines
Which parts of the threads and comments services does no test reach? The coverage report shows it line by line.

Challenge
0/3
Find the Untested Lines
Acceptance criteria


npm run test:cov shows 100 % of the lines for the threads service and the comments service

Every new test checks a result, an exception, or a call, not only that a line runs
Technical requirements


Each new test is a unit or an integration test, whichever level fits the line
Done when
Open coverage/index.html in the browser and show both services at 100 % lines.

Hint
npm run test:cov runs the *.spec.ts files, not the e2e tests. The column “Uncovered Line #s” names the lines no test reaches. A line that depends on the database, like the statistics of the authors, is easier to test against SQLite than with mocks.


# NestJS Authentication - Challenges
Translate this file ↗
The challenges are written as tickets: a short context, then a box with acceptance criteria, which describe what the result must do, and technical requirements, which name what you have to use. If you get stuck, open the step-by-step help below a ticket.

Every ticket names its tests under Technical requirements: one or two e2e tests for the behavior that would hurt most if it broke. The tests you already have keep passing.

Accounts with Passwords
Anyone can post as any other person: Cyber Chat retrieves the author’s name from the request body, and there is nothing stopping a client from putting ada into the request. The first step is account creation. People sign up with a username and a password, and Cyber Chat must not reveal these passwords, not even from a copy of its database.

Challenge
0/7
Accounts with Passwords
Acceptance criteria


POST /auth/register with { "username": "ada", "password": "correct horse battery staple" } answers 201 with exactly the fields id and username

A second registration with the same username answers 409

A password shorter than 15 or longer than 128 characters answers 400, and so does a username that is missing, empty, or longer than 40 characters

The users table stores an Argon2id hash for each user, never the password itself
Technical requirements


A User entity with id (UUID), username (unique, up to 40 characters), and passwordHash

Passwords are hashed with the argon2 package, and the response is mapped with a response DTO

Tests: an e2e test that registers a user and checks the whole response body with toEqual, and one for the 409
Done when
Register ada twice: the first request answers 201 with id and username, the second 409.

Step by step
Stop the server and delete data/cyber-chat.sqlite. The sample threads were written by authors without an account, and whoever registers one of those names would later count as their author.
Install argon2. Generate the users module and service with nest g module users and nest g service users --no-spec.
Create src/users/user.entity.ts with a class User: @Entity("users"), @PrimaryGeneratedColumn("uuid") for id, @Column({ length: 40, unique: true }) for username, and @Column() for passwordHash. Register it with TypeOrmModule.forFeature([User]) in UsersModule, and export UsersService.
In UsersService, inject the repository and add findByUsername(username) with findOneBy(), and create(username, passwordHash), which throws a ConflictException when existsBy({ username }) finds the name.
Generate the auth module, service, and controller with --no-spec for the service and the controller. AuthModule imports UsersModule.
Create src/auth/dto/register.dto.ts with RegisterDto: username with the rules the old author field had (@Transform() for the spaces, @IsString(), @IsNotEmpty(), @MaxLength(40)), and password with @IsString(), @MinLength(15), and @MaxLength(128).
In AuthService, add register(dto): hash the password with argon2.hash() and pass the username and the hash to UsersService.create().
Create src/users/dto/user-response.dto.ts with @Expose() on id and username. In AuthController, add @Post("register"), which maps the new user with plainToInstance(..., { excludeExtraneousValues: true }).
Create test/auth.e2e-spec.ts with the two tests.
Hint
If the second registration answers 500 instead of 409, the unique column stopped the insert before your service could. Check with existsBy() before you call save().

A Token for Every Login
An account alone will not be sufficient for the next request. Clients need something they can send with every request to prove their identity without having to provide their password each time.

Challenge
0/6
A Token for Every Login
Acceptance criteria


POST /auth/login with the right username and password answers 200 with { "accessToken": "..." }

A wrong password and an unknown username both answer 401 with the same message

The token is a JWT. Its payload holds the user’s ID in sub, the username, and an expiry one hour after the login.

Without JWT_SECRET, the application does not start
Technical requirements


@nestjs/jwt signs the token, and the secret comes from .env through ConfigService, never from the code

Tests: an e2e test that logs in and receives a token, and one for the 401 of a wrong password. vitest.config.e2e.ts gives the tests a JWT_SECRET of their own.
Done when
Log in as ada, paste the token into the debugger at jwt.io, and show sub, username, and exp. Then log in with a wrong password: 401.

Step by step
Install @nestjs/jwt. Generate a secret with node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))", add it to .env as JWT_SECRET, and add JWT_SECRET= without a value to .env.example.
In AuthModule, import JwtModule.registerAsync() with imports: [ConfigModule], inject: [ConfigService], and a factory that returns secret: config.getOrThrow<string>("JWT_SECRET") and signOptions: { expiresIn: "1h" }.
Create LoginDto with username and password, both with @IsString().
Create src/auth/auth.types.ts with export type JwtPayload = { sub: string; username: string };.
In AuthService, inject JwtService and add login(dto): find the user with findByUsername(), check the password with argon2.verify(user.passwordHash, dto.password), and throw new UnauthorizedException("Invalid username or password") if either fails. Otherwise return this.jwtService.signAsync({ sub: user.id, username: user.username }).
In AuthController, add @Post("login") with @HttpCode(HttpStatus.OK), which returns { accessToken }.
Add JWT_SECRET with any string of at least 32 characters to the env section of vitest.config.e2e.ts, next to DATABASE_PATH, and write the two tests.
Hint
If the login answers 500 and the server log says secretOrPrivateKey must have a value, JWT_SECRET exists in .env but is empty.

Write Under Your Own Name
Reading remains possible for everyone, but writing requires registration. At present, a client can still post under another person’s name, as the author is taken from the request body. From now on, the author of a thread or comment will be the user who owns the token.

Challenge
0/7
Write Under Your Own Name
Acceptance criteria


GET /threads, GET /threads/authors, GET /threads/:id, GET /comments/:id, registration, and login work without a token

POST /threads, PATCH /threads/:id, DELETE /threads/:id, POST /threads/:id/comments, and DELETE /comments/:id answer 401 without a valid token

A thread or comment created with a token has the token’s username as author

author in the body of a new thread or comment answers 400
Technical requirements


One global guard registered with APP_GUARD, and open routes are marked with a @Public() decorator

Handlers read the user with a @CurrentUser() decorator of your own, not with @Req()

Tests: an e2e test for the 401 of a write without a token, and one that shows that the author comes from the token. The existing e2e tests pass again, now with a token.
Done when
Create a thread without a token (401), then with ada’s token and "author": "eve" in the body (400), then without author (201, and the thread shows "author": "ada").

Step by step
Add AuthUser = { id: string; username: string } and AuthenticatedRequest = Request & { user: AuthUser } to auth.types.ts, with Request imported with import type from "express".
Create src/auth/public.decorator.ts with IS_PUBLIC_KEY and Public = () => SetMetadata(IS_PUBLIC_KEY, true).
Create src/auth/auth.guard.ts. canActivate() first asks Reflector with getAllAndOverride() whether the route is public. Otherwise it reads the Bearer token from the Authorization header, verifies it with jwtService.verifyAsync(), and sets request.user = { id: payload.sub, username: payload.username }. A missing or invalid token throws UnauthorizedException.
Register the guard in the providers of AuthModule with { provide: APP_GUARD, useClass: AuthGuard }. Put @Public() on the register and login routes and on the four reading routes.
Create src/auth/current-user.decorator.ts with createParamDecorator(), which returns request.user.
Delete author with its decorators from CreateThreadDto and CreateCommentDto.
In ThreadsController, add @CurrentUser() user: AuthUser to the handlers that create threads and comments. Pass { title: dto.title, body: dto.body, author: user.username } and { body: dto.body, author: user.username } to the services.
Change the parameter types of ThreadsService.create(), ThreadsService.addComment(), and CommentsService.create() to Pick<Thread, "title" | "author" | "body"> and Pick<Comment, "author" | "body">. Run npm run check. The unit and integration tests pass as they are.
Create test/sign-up.ts with a helper that registers and logs in a user and returns the token. In test/threads.e2e-spec.ts, get a token in beforeEach, send it with .set("Authorization", ...) on every request that writes, and remove author from the bodies. Then add the two new tests.
Hint
If npm run check reports TS1272 in a controller, AuthUser is imported with a normal import. It is a type, so it needs import type.

Bonus: Who Am I?
A client that stores a token wants to know who owns that token, for example, to display the username in its header.

Challenge
0/4
Who Am I?
Acceptance criteria


GET /auth/me with a valid token answers 200 with id and username

Without a token, it answers 401
Technical requirements


The route reads the user with @CurrentUser() and sends no query to the database

Test: an e2e test that calls the route with a token from your sign-up helper
Done when
Call GET /auth/me with ada’s token and without one.

Hint
If GET /auth/me answers 200 without a token, with an empty body, @Public() sits on the class AuthController. Put it on the register and login routes only.


# NestJS Authorization - Challenges
Translate this file ↗
Each challenge is structured as a ticket: a short context, followed by acceptance criteria describing the observable behavior and technical requirements naming the building blocks to use. If you get stuck, expand the step-by-step guide or hint below the ticket.

Every ticket lists the required tests under Technical requirements: one or two e2e tests covering the most important failure modes. All existing unit, integration, and e2e tests must keep passing.

Only Authors Change Their Posts
Cyber Chat records the author of every thread and comment from the caller’s JWT, but it does not check author on updates or deletes yet. Right now, any logged-in account can rewrite someone else’s thread or delete another user’s comments. Restrict editing and deleting to the original author.

Challenge
0/6
Only Authors Change Their Posts
Acceptance criteria


PATCH /threads/:id by anyone other than the thread’s author answers 403, and the stored thread remains unchanged

DELETE /threads/:id and DELETE /comments/:id by anyone other than the author answer 403

Authors can still edit and delete their own threads and comments

Requests for an unknown :id still answer 404 for every logged-in user
Technical requirements


ThreadsService and CommentsService check author after loading the entity and throw a ForbiddenException on mismatch

Tests: an e2e test verifying 403 when another user sends PATCH /threads/:id (including a GET check that the thread stayed unchanged), and an e2e test verifying 403 when another user deletes a comment
Done when
Log in as ada and create a thread. Log in as bob and try to update its title and delete it: both requests answer 403. As ada, update the title: 200.

Step by step
In ThreadsService, extract a private helper findOneOrThrow(id: string): Promise<Thread> that loads a thread via findOneBy({ id }) and throws NotFoundException when none exists.
Add a third parameter user: AuthUser to update(). Load the thread with findOneOrThrow(id), and throw new ForbiddenException("Only the author may edit this thread") when thread.author !== user.username. Merge the DTO and save as before.
Add user: AuthUser to remove(). Load the thread with findOneOrThrow(id), check thread.author !== user.username in the same way, and delete the loaded entity with this.threads.remove(thread). The 404 for unknown IDs now comes from findOneOrThrow() instead of checking affected.
Add user: AuthUser to CommentsService.markDeleted() and check comment.author !== user.username right after findById(id).
In ThreadsController and CommentsController, inject @CurrentUser() user: AuthUser into the three handlers (PATCH /threads/:id, DELETE /threads/:id, DELETE /comments/:id) and pass user to the service methods.
Run npm run check. TypeScript will list every unit and integration test that still calls update(), remove(), or markDeleted() without a user argument. Pass a matching user object such as { id: "u1", username: "ada" }, and make sure the mocked thread in the update() unit test has author: "ada". In the unit test for deleting an unknown thread, mock findOneBy() to return null instead of mocking delete() with affected: 0.
Create test/authorization.e2e-spec.ts with the two required e2e tests. Each test registers two distinct users via your signUp() helper.
Hint
If the second signUp() call in a test fails with 409 Conflict, both calls are registering the default username "ada". Pass a second username explicitly, such as signUp(app, "bob").

Moderators
When an account posts spam or insults, the community cannot wait for the author to remove their own posts. Trusted moderators need permission to delete any thread or comment and attach internal moderation notes to threads. Moderators must not edit someone else’s thread, however: modifying a post’s text would alter content published under another user’s name.

Challenge
0/7
Moderators
Acceptance criteria


DELETE /threads/:id and DELETE /comments/:id by a moderator succeed for any thread or comment

PATCH /threads/:id by a moderator on another user’s thread still answers 403

PUT /threads/:id/moderation-note with { "note": "..." } answers 204 for moderators, 403 for regular members, and 401 without a token; the note still never appears in GET /threads or GET /threads/:id

After npm run build, running node dist/set-role.js <username> <member|moderator> updates a user’s role, taking effect on their next login
Technical requirements


A role column on User supporting "member" (default) and "moderator", included in JwtPayload and AuthUser

A @Roles() decorator created with Reflector.createDecorator() and a global RolesGuard registered after AuthGuard

Tests: an e2e test where a moderator deletes another user’s thread, and an e2e test verifying 403 when a regular member calls PUT /threads/:id/moderation-note; extend signUp() to accept an optional role
Done when
Promote your account to moderator with set-role.js and log in again. Delete another user’s thread (204) and set a moderation note on an existing thread (204). Calling the moderation-note route with a member token answers 403.

Step by step
In src/users/user.entity.ts, export type Role = "member" | "moderator"; and add role: Role decorated with @Column({ type: "text", default: "member" }).
Add role: Role to JwtPayload and AuthUser in src/auth/auth.types.ts, include user.role when signing the token in AuthService.login(), and copy payload.role onto request.user in AuthGuard.
Create src/auth/roles.decorator.ts exporting export const Roles = Reflector.createDecorator<Role[]>();.
Create src/auth/roles.guard.ts. In canActivate(), read the required roles via this.reflector.getAllAndOverride(Roles, [context.getHandler(), context.getClass()]). Return true when roles is undefined; otherwise return roles.includes(request.user.role).
Register { provide: APP_GUARD, useClass: RolesGuard } in the providers array of AuthModule, directly below AuthGuard.
In ThreadsService.remove() and CommentsService.markDeleted(), allow moderators to delete: throw ForbiddenException only when author !== user.username && user.role !== "moderator". Leave ThreadsService.update() restricted to the author only.
Create src/threads/dto/moderation-note.dto.ts with note: string (@IsString(), @MaxLength(2000)). Add setModerationNote(id: string, note: string) to ThreadsService: load the thread with findOneOrThrow(id), assign thread.moderationNote = note, and save. In ThreadsController, add a handler decorated with @Roles(["moderator"]), @Put(":id/moderation-note"), and @HttpCode(HttpStatus.NO_CONTENT).
Add setRole(username: string, role: Role) to UsersService, throwing NotFoundException if the username does not exist. Create src/set-role.ts: read username and role from process.argv.slice(2), exit with a usage message if role is neither "member" nor "moderator", boot the container via NestFactory.createApplicationContext(AppModule, { logger: ["error"] }), call app.get(UsersService).setRole(username, role), and close the context with await app.close().
Add a third parameter role: Role = "member" to signUp() in test/sign-up.ts. When role !== "member", update the row between registration and login via app.get<Repository<User>>(getRepositoryToken(User)).update({ username }, { role }).
Run npm run check and add role: "member" to user fixtures in your unit and integration tests. Then add the two e2e tests to test/authorization.e2e-spec.ts.
Hint
If PUT /threads/:id/moderation-note without a token answers 500 instead of 401, RolesGuard is running before AuthGuard and reading user.role while request.user is still undefined. Check the order of your two APP_GUARD providers in AuthModule.

Bonus: Read the Moderation Note
Moderators can store a note on a thread, but no endpoint exposes it yet. Add a moderator-only route to read the note back.

Challenge
0/4
Read the Moderation Note
Acceptance criteria


GET /threads/:id/moderation-note answers 200 with { "note": "..." } for moderators, or { "note": null } when the thread has no note yet

Regular members receive 403, and an unknown thread :id answers 404 for moderators
Technical requirements


Restrict the endpoint with @Roles(["moderator"])

Test: an e2e test where a moderator sets a note on a thread and reads it back via GET
Done when
As a moderator, set a moderation note on a thread and fetch it with GET /threads/:id/moderation-note.

Hint
@Get(":id/moderation-note") and @Get(":id") can coexist in ThreadsController in either order because their URL paths have a different number of segments.

Bonus: Appoint Moderators
Promoting every new moderator via set-role.js requires shell access to the host. Let existing moderators grant and revoke the moderator role through the API.

Challenge
0/5
Appoint Moderators
Acceptance criteria


PATCH /users/:username/role with { "role": "moderator" } or { "role": "member" } answers 204 for moderators, and the updated role takes effect on that user’s next login

Any other role value answers 400, and an unknown username answers 404

Regular members receive 403
Technical requirements


Add a UsersController to UsersModule, restricted with @Roles(["moderator"]), using a DTO that validates the two allowed role values

Test: an e2e test where a moderator promotes a member, verifies that the member’s old token still receives 403, logs the promoted user in again, and verifies that the new token succeeds
Done when
As a moderator, promote bob via PATCH /users/bob/role. Verify that bob still gets 403 when deleting someone else’s thread with his old token, then log in as bob again and delete the thread (204).

Hint
@IsIn(["member", "moderator"]) from class-validator rejects every value outside the allowed list with 400 Bad Request.