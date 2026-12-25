import { prismaInstance } from "../src/config/prisma";

// Fictional demo records only. Verify real care and allergy instructions before serving food.
// Foods.amount is an example whole-unit price; stock count and unit are stored separately.
const rooms = [
  {
    room_section: "General Ward",
    room_name: "G-101",
  },
  {
    room_section: "General Ward",
    room_name: "G-102",
  },
  {
    room_section: "General Ward",
    room_name: "G-103",
  },
  {
    room_section: "General Ward",
    room_name: "G-104",
  },
  {
    room_section: "General Ward",
    room_name: "G-105",
  },
  {
    room_section: "General Ward",
    room_name: "G-106",
  },
  {
    room_section: "General Ward",
    room_name: "G-107",
  },
  {
    room_section: "General Ward",
    room_name: "G-108",
  },
  {
    room_section: "Surgical Ward",
    room_name: "S-201",
  },
  {
    room_section: "Surgical Ward",
    room_name: "S-202",
  },
];

const foods = [
  {
    name_of_food: "Oatmeal",
    amount: 5,
    available_quantity: 24,
    quantity_unit: "portions",
  },
  {
    name_of_food: "Mashed potatoes",
    amount: 6,
    available_quantity: 18,
    quantity_unit: "portions",
  },
  {
    name_of_food: "Applesauce",
    amount: 4,
    available_quantity: 30,
    quantity_unit: "cups",
  },
  {
    name_of_food: "Low-sodium vegetable soup",
    amount: 8,
    available_quantity: 16,
    quantity_unit: "bowls",
  },
  {
    name_of_food: "Grilled chicken with rice",
    amount: 14,
    available_quantity: 20,
    quantity_unit: "portions",
  },
  {
    name_of_food: "Baked white fish with rice",
    amount: 16,
    available_quantity: 12,
    quantity_unit: "portions",
  },
  {
    name_of_food: "Steamed vegetables",
    amount: 7,
    available_quantity: 22,
    quantity_unit: "portions",
  },
  {
    name_of_food: "Plain yogurt",
    amount: 4,
    available_quantity: 26,
    quantity_unit: "cups",
  },
  {
    name_of_food: "Lactose-free yogurt",
    amount: 5,
    available_quantity: 14,
    quantity_unit: "cups",
  },
  {
    name_of_food: "Whole-grain toast",
    amount: 3,
    available_quantity: 40,
    quantity_unit: "slices",
  },
];

const patients = [
  {
    names: "Ava Mitchell",
    doctors_recommendation: "DEMO ONLY: Choose soft-texture meals; verify current diet and allergy orders.",
    room_name: "G-101",
  },
  {
    names: "Noah Carter",
    doctors_recommendation: "DEMO ONLY: Choose low-sodium options if allowed by the current care plan.",
    room_name: "G-102",
  },
  {
    names: "Maya Chen",
    doctors_recommendation: "DEMO ONLY: Choose lower-sugar options if allowed by the current care plan.",
    room_name: "G-103",
  },
  {
    names: "Luca Diaz",
    doctors_recommendation: "DEMO ONLY: Verify gluten-free ingredients and prevent cross-contact.",
    room_name: "G-104",
  },
  {
    names: "Samira Ellis",
    doctors_recommendation: "DEMO ONLY: Verify that meals are dairy-free before serving.",
    room_name: "G-105",
  },
  {
    names: "Oliver Ford",
    doctors_recommendation: "DEMO ONLY: Offer clear liquids only if currently ordered by the care team.",
    room_name: "G-106",
  },
  {
    names: "Chloe Green",
    doctors_recommendation: "DEMO ONLY: Choose soft-texture snacks; verify current diet and allergy orders.",
    room_name: "G-107",
  },
  {
    names: "Ethan Hall",
    doctors_recommendation: "DEMO ONLY: Follow the current care-team diet and allergy orders.",
    room_name: "G-108",
  },
  {
    names: "Grace Ingram",
    doctors_recommendation: "DEMO ONLY: Verify that meals are lactose-free before serving.",
    room_name: "S-201",
  },
  {
    names: "Isaac James",
    doctors_recommendation: "DEMO ONLY: Follow the current care-team diet and allergy orders.",
    room_name: "S-202",
  },
];

const previouslySeededRoomNames = [
  "S-203",
  "S-204",
  "S-205",
  "S-206",
  "P-301",
  "P-302",
  "P-303",
  "P-304",
  "R-401",
  "R-402",
];

const previouslySeededFoodNames = [
  "Scrambled eggs",
  "Chicken noodle soup",
  "Turkey sandwich",
  "Fruit cup",
  "Unsalted crackers",
  "Herbal tea",
  "Gluten-free rice bowl",
  "Dairy-free lentil soup",
  "Low-sugar oatmeal",
  "Banana",
];

const previouslySeededPatientNames = [
  "Zoe Kim",
  "Leo Martin",
  "Nora Patel",
  "Eli Quinn",
  "Ruby Singh",
  "Theo Walker",
  "Ava Young",
  "Milo Brooks",
  "Isla Cole",
  "Ben Rivera",
];

async function main() {
  const deletedOrderCount = await prismaInstance.$transaction(
    async (transaction) => {
      const { count } = await transaction.orders.deleteMany();
      await transaction.patient.deleteMany({
        where: {
          names: {
            in: [
              ...patients.map(({ names }) => names),
              ...previouslySeededPatientNames,
            ],
          },
        },
      });
      await transaction.rooms.deleteMany({
        where: {
          room_name: {
            in: [
              ...rooms.map(({ room_name }) => room_name),
              ...previouslySeededRoomNames,
            ],
          },
        },
      });
      await transaction.foods.deleteMany({
        where: {
          name_of_food: {
            in: [
              ...foods.map(({ name_of_food }) => name_of_food),
              ...previouslySeededFoodNames,
            ],
          },
        },
      });

      const roomIds = new Map<string, string>();
      for (const room of rooms) {
        const createdRoom = await transaction.rooms.create({ data: room });
        roomIds.set(createdRoom.room_name, createdRoom.id);
      }

      await transaction.foods.createMany({ data: foods });

      const patientData = patients.map(({ room_name, ...patient }) => {
        const room_id = roomIds.get(room_name);
        if (!room_id) {
          throw new Error(`Seed room not found: ${room_name}`);
        }

        return { ...patient, room_id };
      });
      await transaction.patient.createMany({ data: patientData });

      return count;
    },
    { maxWait: 15000, timeout: 60000 },
  );

  console.log(
    `Seed complete: deleted ${deletedOrderCount} orders; created 10 rooms, patients, and foods.`,
  );
}

main()
  .catch((error: unknown) => {
    console.error("Database seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prismaInstance.$disconnect();
  });
