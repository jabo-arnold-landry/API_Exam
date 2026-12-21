import { PrismaClient } from "@prisma/client/extension";
import { prismaInstance } from "../config/prisma";
import NotFound from "../error/not-found.error";
import { foodServices } from "./food.services";
import foodRepository from "../repository/food/food.repository";


class Order {
  db: PrismaClient;
  constructor() {
    this.db = prismaInstance;
  }
  async processOrder(order: Record<string, any>) {
    const { foodName, quantity, patient } = order;
    const food = await foodRepository.getFoodByName(foodName);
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

 
  async viewOrder(id: string) {
    const order = await prismaInstance.orders.findUnique({
      where: { id },
      select: {
        id: true,
        quantity: true,
        amount_to_pay: true,
        delivered: true,
        order: {
          select: {
            id: true,
            name_of_food: true,
            quantity_unit: true,
          },
        },
        patient_who_ordered: {
          select: {
            id: false,
            names: true,
            doctors_recommendation: true,
            room: {
              select: {
                room_section: true,
                room_name: true,
              },
            },
          },
        },
      },
    });

    if (!order) {
      throw new NotFound("Order not found");
    }

    return order;
  }
}
export const orderServices = new Order();
