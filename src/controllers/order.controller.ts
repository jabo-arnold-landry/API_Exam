import { Request, Response } from "express";
import { orderServices } from "../services/order.services";
import BadRequestError from "../error/bad-request-error";
import ordersRepository from "../repository/orders/orders.repository";

class OrderController {
  async placeOrder(req: Request, res: Response) {
    const order = req.body;
    await orderServices.processOrder(order);

    return res.status(201).json({
      status: "success",
      data: "You're order was placed, please wait while it is being processed!",
    });
  }

  async viewOrder(req: Request, res: Response) {
    const orderId = req.params.id;
    if (typeof orderId !== "string") {
      throw new BadRequestError("the inputted id is invalid");
    }

    const order = await orderServices.viewOrder(orderId);

    return res.status(200).json({
      status: "success",
      data: order,
    });
  }

  async viewOrders(_: Request, res: Response) {
    const orders = await ordersRepository.displayOrders();

    return res.status(201).json({
      status: "success",
      data: orders,
    });
  }

  async approveOrder(req: Request, res: Response) {
    const orderId = req.params.id;
    if (typeof orderId !== "string") {
      throw new BadRequestError("Order ID is not valid");
    }
    await ordersRepository.approveOrder(orderId);
    return res.status(200).json({
      status: "success",
      data: `Successfully delivered order with id ${orderId}`,
    });
  }
}
export const orderController = new OrderController();
