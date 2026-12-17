import { PrismaClient } from "@prisma/client/extension";
import { prismaInstance } from "../config/prisma";
import { foodServices } from "./food.services";
// import { patientServices } from "./patients.services";

class Order {
  db: PrismaClient;
  constructor() {
    this.db = prismaInstance;
  }
  async processOrder(order: Record<string, any>) {
    const { foodName, quantity, patient } = order;
    const food = await foodServices.SelectFood(foodName);
    const finalAmount = food.amount * quantity;

    await prismaInstance.orders.create({
      data: {
        quantity: quantity.toString() ?? "1",
        amount_to_pay: finalAmount,
        food_id: food.id,
        patient_id: patient,
      },
    });
    
    await foodServices.updateFoodInventory(food.id, quantity);
  }
}
export const orderServices = new Order();
