import express from "express";
import { foodController } from "./controllers/food.controller";
import { orderController } from "./controllers/order.controller";

const app = express();

app.use(express.json());

//foods routes
app.get("/api/v1/foods/all-foods", foodController.showAvailableFood);
app.get("/api/v1/foods/food/:id", foodController.showOneFood);

//order routes
app.post("/api/v1/order/place-order", orderController.placeOrder);
app.get("/api/v1/order/:id", orderController.viewOrder);
app.get("/api/v1/orders", orderController.viewOrders);

export default app;
