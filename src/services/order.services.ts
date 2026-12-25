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
  async viewOrders() {
    return await ordersRepository.displayOrders();
  }

  async orderFiltering(
    filterObj: Record<string, any>,
    dataSet: Record<string, any>[],
  ) {
    const fieldsToSelect = Object.keys(filterObj)!;
    const filteredOrders = [];
    let count = 0;

    while (count < dataSet.length) {
      for (let i = 0; i < fieldsToSelect.length; i++) {
        const field = fieldsToSelect[i];
        const filteredData =
          field !== undefined && dataSet[count]?.[field] === filterObj[field];
        if (filteredData) {
          filteredOrders.push(dataSet[count]);
        }
      }
      count++;
    }
    return [...new Set(filteredOrders)] as const;
  }
}
export const orderServices = new Order();
