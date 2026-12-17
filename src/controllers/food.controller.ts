import { Request, Response } from "express";
import { prismaInstance } from "../config/prisma";
import { foodServices } from "../services/food.services";

class FoodController {
  async showAvailableFood(_: Request, res: Response) {
    const allFood = await prismaInstance.foods.findMany({
      where: { available_quantity: { gte: 1 } },
      select: {
        id: true,
        amount: true,
        available_quantity: true,
        quantity_unit: true,
        name_of_food: true,
      },
    });

    return res.status(200).json({
      status: "success",
      data: allFood,
    });
  }

  async showOneFood(req: Request, res: Response) {
    const foodId = req.params.id;
    const food = await foodServices.SelectFoodById(foodId as string);
    return res.status(200).json({
      status: "success",
      data: food,
    });
  }
}

export const foodController = new FoodController();
