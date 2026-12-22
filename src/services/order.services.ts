import { foodServices } from "./food.services";
import foodRepository from "../repository/food/food.repository";
import ordersRepository from "../repository/orders/orders.repository";

class Order {
  constructor() {}
  async processOrder(order: Record<string, any>) {
    const { foodName, quantity } = order;
    const food = await foodRepository.getFoodByName(foodName);
    const finalAmount = food.amount * quantity;
    const finalOrder = { ...order, finalAmount };

    const createdOrder = await ordersRepository.createOrder(finalOrder);
    if (!createdOrder.id) {
      throw new Error("something went wrong please try again");
    }

    await foodServices.updateFoodInventory(food.id, quantity);
    return createdOrder;
  }

  async viewOrder(id: string) {
    return ordersRepository.displayOrder(id);
  }
  
}
export const orderServices = new Order();
