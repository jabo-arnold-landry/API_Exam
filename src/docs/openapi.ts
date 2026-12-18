const openApiDocument = {
  openapi: "3.0.3",
  info: {
    title: "Hospital Restaurant API",
    version: "1.0.0",
    description:
      "Food ordering API. Staff signup is public. Staff accounts can deactivate themselves; inactive accounts cannot log in or access staff-only endpoints.",
  },
  servers: [{ url: "/" }],
  tags: [
    { name: "Staff authentication" },
    { name: "Foods" },
    { name: "Orders" },
  ],
  paths: {
    "/api/v1/staff/signup": {
      post: {
        tags: ["Staff authentication"],
        summary: "Create a restaurant staff account",
        description:
          "Public signup. A successful signup returns a bearer token. Restrict signup before using real patient data.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/StaffCredentials" },
              example: {
                email: "staff@example.com",
                password: "example-password-123",
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Account created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/StaffAuthResponse" },
              },
            },
          },
          "400": { description: "Invalid email or password" },
          "409": { description: "An account with this email already exists" },
        },
      },
    },
    "/api/v1/staff/login": {
      post: {
        tags: ["Staff authentication"],
        summary: "Log in restaurant staff",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/StaffCredentials" },
            },
          },
        },
        responses: {
          "200": {
            description: "Authenticated",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/StaffAuthResponse" },
              },
            },
          },
          "400": { description: "Invalid request" },
          "401": { description: "Invalid email or password" },
        },
      },
    },
    "/api/v1/staff/me": {
      delete: {
        tags: ["Staff authentication"],
        summary: "Deactivate the authenticated staff account",
        description:
          "Soft-deactivates the authenticated staff account. The staff record is retained, and the account can no longer log in or use authenticated endpoints.",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": {
            description: "Staff account deactivated",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "success" },
                    data: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        active: { type: "boolean", example: false },
                      },
                    },
                  },
                },
              },
            },
          },
          "401": { description: "Active staff bearer token required" },
          "404": { description: "Active staff account not found" },
        },
      },
    },
    "/api/v1/foods/all-foods": {
      get: {
        tags: ["Foods"],
        summary: "List foods in stock",
        responses: {
          "200": {
            description: "Foods with available stock",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "success" },
                    data: {
                      type: "array",
                      items: { $ref: "#/components/schemas/Food" },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/v1/foods/food/{id}": {
      get: {
        tags: ["Foods"],
        summary: "Get food details",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          "200": {
            description: "Food details",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "success" },
                    data: { $ref: "#/components/schemas/Food" },
                  },
                },
              },
            },
          },
          "404": { description: "Food not found" },
        },
      },
    },
    "/api/v1/order/place-order": {
      post: {
        tags: ["Orders"],
        summary: "Place a patient food order",
        description: "Public endpoint; patient must be an existing Patient ID.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/PlaceOrderRequest" },
              example: {
                foodName: "Oatmeal",
                quantity: 1,
                patient: "existing-patient-id",
              },
            },
          },
        },
        responses: {
          "201": { description: "Order accepted" },
          "400": { description: "Invalid request" },
          "404": { description: "Food not found" },
        },
      },
    },
    "/api/v1/orders": {
      get: {
        tags: ["Orders"],
        summary: "List orders",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": {
            description: "Order list",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "success" },
                    data: {
                      type: "array",
                      items: { $ref: "#/components/schemas/OrderSummary" },
                    },
                  },
                },
              },
            },
          },
          "401": { description: "Staff bearer token required" },
        },
      },
    },
    "/api/v1/order/{id}": {
      get: {
        tags: ["Orders"],
        summary: "View order and patient details",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          "200": {
            description: "Order, patient, room, and recommendation details",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "success" },
                    data: { $ref: "#/components/schemas/OrderDetails" },
                  },
                },
              },
            },
          },
          "401": { description: "Staff bearer token required" },
          "404": { description: "Order not found" },
        },
      },
    },
    "/api/v1/order/approve-order/{id}": {
      patch: {
        tags: ["Orders"],
        summary: "Mark an order as delivered",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          "200": {
            description: "Order marked as delivered",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "success" },
                    data: {
                      type: "string",
                      example: "Successfully updated order with id 123",
                    },
                  },
                },
              },
            },
          },
          "401": { description: "Staff bearer token required" },
          "404": { description: "Order not found" },
        },
      },
    },
  },
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
    schemas: {
      StaffCredentials: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: { type: "string", format: "email" },
          password: {
            type: "string",
            minLength: 6,
            maxLength: 72,
            description: "At least 6 characters and at most 72 UTF-8 bytes.",
          },
        },
      },
      StaffAuthResponse: {
        type: "object",
        properties: {
          status: { type: "string", example: "success" },
          data: {
            type: "object",
            properties: {
              staff: {
                type: "object",
                properties: {
                  id: { type: "string" },
                  email: { type: "string", format: "email" },
                  active: { type: "boolean", example: true },
                },
              },
              token: { type: "string" },
            },
          },
        },
      },
      Food: {
        type: "object",
        properties: {
          id: { type: "string" },
          name_of_food: { type: "string" },
          amount: { type: "integer" },
          available_quantity: { type: "integer" },
          quantity_unit: { type: "string" },
        },
      },
      PlaceOrderRequest: {
        type: "object",
        required: ["foodName", "quantity", "patient"],
        properties: {
          foodName: { type: "string" },
          quantity: { type: "integer", minimum: 1 },
          patient: {
            type: "string",
            description: "ID of an existing patient.",
          },
        },
      },
      OrderSummary: {
        type: "object",
        properties: {
          amount_to_pay: { type: "integer" },
          delivered: { type: "boolean" },
          food_id: { type: "string" },
        },
      },
      OrderDetails: {
        type: "object",
        properties: {
          id: { type: "string" },
          quantity: { type: "string" },
          amount_to_pay: { type: "integer" },
          delivered: { type: "boolean" },
          order: {
            type: "object",
            properties: {
              id: { type: "string" },
              name_of_food: { type: "string" },
              quantity_unit: { type: "string" },
            },
          },
          patient_who_ordered: {
            type: "object",
            properties: {
              names: { type: "string" },
              doctors_recommendation: { type: "string" },
              room: {
                type: "object",
                properties: {
                  room_section: { type: "string" },
                  room_name: { type: "string" },
                },
              },
            },
          },
        },
      },
    },
  },
};

export default openApiDocument;
