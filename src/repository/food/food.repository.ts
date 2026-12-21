import { prismaInstance } from "../../config/prisma";
import NotFound from "../../error/not-found.error";
import IFoodRepository, { Food } from "./food.interface";

class FoodRepository implements IFoodRepository {
  async getAvailableFood(): Promise<Food[]> {
    const food = await prismaInstance.foods.findMany({
      where: { available_quantity: { gte: 1 } },
      select: {
        id: true,
        amount: true,
        available_quantity: true,
        quantity_unit: true,
        name_of_food: true,
      },
    });
    if (!food) {
      throw new NotFound();
    }
    return food;
  }
  async getFoodByID(id: string): Promise<Food> {
    const food = await prismaInstance.foods.findFirst({
      where: { id: id },
    });
    if (!food?.id) {
      throw new NotFound();
    }
    return food;
  }

  async getFoodByName(foodName: string): Promise<Food> {
    const food = await prismaInstance.foods.findFirst({
      where: { name_of_food: foodName },
    });
    if (!food?.id) {
      throw new NotFound();
    }
    return food;
  }

  async updateFoodInventory(id: string, quantity: number): Promise<any> {
    const food = await this.getFoodByID(id);
    const remainingQuantity = food.available_quantity - quantity;
    await prismaInstance.foods.update({
      where: { id },
      data: { available_quantity: remainingQuantity },
    });
  }
}

const foodRepository = new FoodRepository();
export default foodRepository;
