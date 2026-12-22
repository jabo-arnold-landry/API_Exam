import { prismaInstance } from "../../config/prisma";
import NotFound from "../../error/not-found.error";
import IOrders, { OrderInterface } from "./orders.interface";

class OrdersRepository implements IOrders {
  async createOrder(orderDetails: Record<string, any>) {
    const { food, quantity, patient, finalAmount } = orderDetails;

    const order = await prismaInstance.orders.create({
      data: {
        quantity: quantity.toString() ?? "1",
        amount_to_pay: finalAmount,
        food_id: food.id,
        patient_id: patient,
      },
    });
    return order;
  }

  async displayOrder(id: string): Promise<OrderInterface> {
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

  async displayOrders(): Promise<Record<string, any>> {
    const orders = await prismaInstance.orders.findMany({
      select: {
        patient_id: false,
        amount_to_pay: true,
        delivered: true,
        food_id: true,
      },
    });
    return orders;
  }

  async approveOrder(id: string): Promise<Record<string, any>> {
    const order = await this.displayOrder(id);
    if (!order.id) {
      throw new NotFound();
    }
    return await prismaInstance.orders.update({
      where: { id },
      data: { delivered: true },
    });
  }
}

const ordersRepository = new OrdersRepository();
export default ordersRepository;
