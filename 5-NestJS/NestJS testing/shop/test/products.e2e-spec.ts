import type { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import request from "supertest";
import type { App } from "supertest/types.js";
import { AppModule } from "../src/app.module.js";

describe("Products (e2e)", () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  async function createUser(): Promise<string> {
    const response = await request(app.getHttpServer())
      .post("/users")
      .send({ name: "Ada", email: "ada@example.com" })
      .expect(201);
    return response.body.id;
  }

  it("creates a product and reads it back", async () => {
    const userId = await createUser();

    const created = await request(app.getHttpServer())
      .post(`/users/${userId}/products`)
      .send({ name: "Lamp", priceInCents: 3499 })
      .expect(201);

    const response = await request(app.getHttpServer())
      .get(`/products/${created.body.id}`)
      .expect(200);

    expect(response.body).toMatchObject({
      name: "Lamp",
      priceInCents: 3499,
      ownerId: userId,
    });
  });
});