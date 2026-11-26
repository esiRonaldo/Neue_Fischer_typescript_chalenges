import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { CreateProductDto } from "./create-product.dto.js";

async function invalidFields(input: object): Promise<string[]> {
  //   const dto = plainToInstance(SomeDto, input);   // object → instance
  // const errors = await validate(dto);            // decorator-ha check mishan
  const dto = plainToInstance(CreateProductDto, input);
  const errors = await validate(dto);
  return errors.map((error) => error.property);
}

describe("CreateProductDto", () => {
  it("accepts a valid product", async () => {
    expect(await invalidFields({ name: "Lamp", priceInCents: 3499 })).toEqual(
      [],
    );
  });

  it("rejects a negative price", async () => {
    expect(await invalidFields({ name: "Lamp", priceInCents: -1 })).toEqual([
      "priceInCents"
    ]);
  });

  it("rejects a price in euros instead of cents", async () => {
    expect(await invalidFields({ name: "Lamp", priceInCents: 34.99 })).toEqual(
      ["priceInCents"],
    );
  });
});