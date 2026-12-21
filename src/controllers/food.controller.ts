import { Request, Response } from "express";
import foodRepository from "../repository/food/food.repository";

class FoodController {
  async showAvailableFood(_: Request, res: Response) {
    const allFood = await foodRepository.getAvailableFood();

    return res.status(200).json({
      status: "success",
      data: allFood,
    });
  }

  async showOneFood(req: Request, res: Response) {
    const foodId = req.params.id;
    const food = await foodRepository.getFoodByID(foodId as string);
    return res.status(200).json({
      status: "success",
      data: food,
    });
  }
}

export const foodController = new FoodController();
