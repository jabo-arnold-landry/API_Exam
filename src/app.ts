import express from "express";
import { foodController } from "./controllers/food.controller";
import { orderController } from "./controllers/order.controller";
import { staffAuthController } from "./controllers/staff-auth.controller";
import { requireStaffAuth } from "./middleware/require-staff-auth";
import swaggerUi from "swagger-ui-express";
import openApiDocument from "./docs/openapi";
import { errorHandler } from "./middleware/error-handler.middleware";

const app = express();

app.use(express.json());
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(openApiDocument, {
    swaggerOptions: { persistAuthorization: false },
  }),
);

app.get("/api-docs.json", (_req, res) => res.json(openApiDocument));
app.get("/", (_req, res) => res.redirect("/api-docs/"));

// Staff accounts can sign up and log in; signup is public by request.
app.post("/api/v1/staff/signup", staffAuthController.signup);
app.post("/api/v1/staff/login", staffAuthController.login);
app.delete(
  "/api/v1/staff/me",
  requireStaffAuth,
  staffAuthController.deactivate,
);

//foods routes
app.get("/api/v1/foods/all-foods", foodController.showAvailableFood);
app.get("/api/v1/foods/food/:id", foodController.showOneFood);

// Placing an order is public; staff-only routes require a bearer token.
app.post("/api/v1/order/place-order", orderController.placeOrder);
app.get("/api/v1/order/:id", requireStaffAuth, orderController.viewOrder);
app.patch(
  "/api/v1/order/approve-order/:id",
  requireStaffAuth,
  orderController.approveOrder,
);
app.get("/api/v1/orders", requireStaffAuth, orderController.viewOrders);

app.use(errorHandler);

export default app;
