import { PrismaClient } from "@prisma/client/extension";
import { prismaInstance } from "../config/prisma";
import NotFound from "../error/not-found.error";

class FoodServices {
  db: PrismaClient;
  constructor() {
    this.db = prismaInstance;
  }
  async SelectFood(foodName: string) {
    const food = await prismaInstance.foods.findFirst({
      where: { name_of_food: foodName },
    });
    if (!food?.id) {
      throw new NotFound();
    }
    return food;
  }

  async SelectFoodById(foodId: string) {
    const food = await prismaInstance.foods.findFirst({
      where: { id: foodId },
    });
    if (!food?.id) {
      throw new NotFound();
    }
    return food;
  }

  async updateFoodInventory(id: string, quantity: number) {
    const food = await this.SelectFoodById(id);
    const remainingQuantity = food.available_quantity - quantity;
    await prismaInstance.foods.update({
      where: { id },
      data: { available_quantity: remainingQuantity },
    });
  }
}

export const foodServices = new FoodServices();
