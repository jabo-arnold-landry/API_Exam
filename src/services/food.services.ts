
import foodRepository from "../repository/food/food.repository";

class FoodServices {
  async updateFoodInventory(id: string, quantity: number) {
    return foodRepository.updateFoodInventory(id, quantity);
  }
}

export const foodServices = new FoodServices();
