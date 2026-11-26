import { NotFoundException } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { getRepositoryToken } from "@nestjs/typeorm";
import type { Repository } from "typeorm";
import { UsersService } from "../users/users.service.js";
import { Product } from "./product.entity.js";
import { ProductsService } from "./products.service.js";

const products = {
  find: vi.fn(),
  findOneBy: vi.fn(),
  create: vi.fn(),
  save: vi.fn(),
  merge: vi.fn(),
  delete: vi.fn(),
} satisfies Partial<Repository<Product>>;

const usersService = {
  getUserById: vi.fn(),
} satisfies Partial<UsersService>;

describe("ProductsService", () => {
  let service: ProductsService;

  beforeEach(async () => {
    vi.resetAllMocks();

    const moduleRef = await Test.createTestingModule({
      providers: [
        ProductsService,
        { provide: getRepositoryToken(Product), useValue: products },
        { provide: UsersService, useValue: usersService },
      ],
    }).compile();

    service = moduleRef.get(ProductsService);
  });

  it("returns the product with the given ID", async () => {
    const lamp = { id: "lamp-id", name: "Lamp", priceInCents: 3499 };
    products.findOneBy.mockResolvedValue(lamp);

    await expect(service.getProductById("lamp-id")).resolves.toEqual(lamp);
    expect(products.findOneBy).toHaveBeenCalledWith({ id: "lamp-id" });
  });

  it("throws a NotFoundException for an unknown ID", async () => {
    products.findOneBy.mockResolvedValue(null);

    await expect(service.getProductById("unknown")).rejects.toThrow(
      NotFoundException,
    );
  });
});