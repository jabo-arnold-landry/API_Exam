import { Request, Response } from "express";
import NotFound from "../error/not-found.error";
import { orderServices } from "../services/order.services";
import { prismaInstance } from "../config/prisma";

class OrderController {
  placeOrder(req: Request, res: Response) {
    const order = req.body;
    orderServices.processOrder(order);
    return res.status(201).json({
      status: "success",
      data: "You're order was placed, please wait while it is being processed!",
    });
  }

  async viewOrder(req: Request, res: Response) {
    const orderId = req.params.id;
    if (typeof orderId !== "string") {
      throw new NotFound("Order ID is required");
    }

    const order = await orderServices.viewOrder(orderId);

    return res.status(200).json({
      status: "success",
      data: order,
    });
  }

  async viewOrders(req: Request, res: Response) {
    const orders = await prismaInstance.orders.findMany({
      select: {
        patient_id: false,
        amount_to_pay: true,
        delivered: true,
        food_id: true,
      },
    });

    return res.status(201).json({
      status: "success",
      data: orders,
    });
  }

  async approveOrder(req: Request, res: Response) {
    const orderId = req.params.id;
    if (typeof orderId !== "string") {
      throw new NotFound("Order ID is not valid");
    }
    await prismaInstance.orders.update({
      where: { id: orderId },
      data: { delivered: true },
    });
    return res
      .status(200)
      .json({
        status: "success",
        data: `Successfully updated order with id ${orderId}`,
      });
  }
}
export const orderController = new OrderController();
