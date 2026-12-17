import { prismaInstance } from "../src/config/prisma";

// Fictional demo records only. Verify real care and allergy instructions before serving food.
// Foods.amount is an example whole-unit price; stock count and unit are stored separately.
const legacySeedIds = (group: number) =>
  Array.from(
    { length: 20 },
    (_, index) =>
      `00000000-0000-4000-8000-${String(group).padStart(4, "0")}${String(index + 1).padStart(8, "0")}`,
  );

const rooms = [
  {
    id: "room-g-101",
    room_section: "General Ward",
    room_name: "G-101",
  },
  {
    id: "room-g-102",
    room_section: "General Ward",
    room_name: "G-102",
  },
  {
    id: "room-g-103",
    room_section: "General Ward",
    room_name: "G-103",
  },
  {
    id: "room-g-104",
    room_section: "General Ward",
    room_name: "G-104",
  },
  {
    id: "room-g-105",
    room_section: "General Ward",
    room_name: "G-105",
  },
  {
    id: "room-g-106",
    room_section: "General Ward",
    room_name: "G-106",
  },
  {
    id: "room-g-107",
    room_section: "General Ward",
    room_name: "G-107",
  },
  {
    id: "room-g-108",
    room_section: "General Ward",
    room_name: "G-108",
  },
  {
    id: "room-s-201",
    room_section: "Surgical Ward",
    room_name: "S-201",
  },
  {
    id: "room-s-202",
    room_section: "Surgical Ward",
    room_name: "S-202",
  },
  {
    id: "room-s-203",
    room_section: "Surgical Ward",
    room_name: "S-203",
  },
  {
    id: "room-s-204",
    room_section: "Surgical Ward",
    room_name: "S-204",
  },
  {
    id: "room-s-205",
    room_section: "Surgical Ward",
    room_name: "S-205",
  },
  {
    id: "room-s-206",
    room_section: "Surgical Ward",
    room_name: "S-206",
  },
  {
    id: "room-p-301",
    room_section: "Pediatrics",
    room_name: "P-301",
  },
  {
    id: "room-p-302",
    room_section: "Pediatrics",
    room_name: "P-302",
  },
  {
    id: "room-p-303",
    room_section: "Pediatrics",
    room_name: "P-303",
  },
  {
    id: "room-p-304",
    room_section: "Pediatrics",
    room_name: "P-304",
  },
  {
    id: "room-r-401",
    room_section: "Recovery Ward",
    room_name: "R-401",
  },
  {
    id: "room-r-402",
    room_section: "Recovery Ward",
    room_name: "R-402",
  },
];

const foods = [
  {
    id: "food-oatmeal",
    name_of_food: "Oatmeal",
    amount: 5,
    available_quantity: 24,
    quantity_unit: "portions",
  },
  {
    id: "food-mashed-potatoes",
    name_of_food: "Mashed potatoes",
    amount: 6,
    available_quantity: 18,
    quantity_unit: "portions",
  },
  {
    id: "food-applesauce",
    name_of_food: "Applesauce",
    amount: 4,
    available_quantity: 30,
    quantity_unit: "cups",
  },
  {
    id: "food-low-sodium-soup",
    name_of_food: "Low-sodium vegetable soup",
    amount: 8,
    available_quantity: 16,
    quantity_unit: "bowls",
  },
  {
    id: "food-chicken-rice",
    name_of_food: "Grilled chicken with rice",
    amount: 14,
    available_quantity: 20,
    quantity_unit: "portions",
  },
  {
    id: "food-baked-fish",
    name_of_food: "Baked white fish with rice",
    amount: 16,
    available_quantity: 12,
    quantity_unit: "portions",
  },
  {
    id: "food-steamed-vegetables",
    name_of_food: "Steamed vegetables",
    amount: 7,
    available_quantity: 22,
    quantity_unit: "portions",
  },
  {
    id: "food-plain-yogurt",
    name_of_food: "Plain yogurt",
    amount: 4,
    available_quantity: 26,
    quantity_unit: "cups",
  },
  {
    id: "food-lactose-free-yogurt",
    name_of_food: "Lactose-free yogurt",
    amount: 5,
    available_quantity: 14,
    quantity_unit: "cups",
  },
  {
    id: "food-whole-grain-toast",
    name_of_food: "Whole-grain toast",
    amount: 3,
    available_quantity: 40,
    quantity_unit: "slices",
  },
  {
    id: "food-scrambled-eggs",
    name_of_food: "Scrambled eggs",
    amount: 7,
    available_quantity: 18,
    quantity_unit: "portions",
  },
  {
    id: "food-chicken-noodle-soup",
    name_of_food: "Chicken noodle soup",
    amount: 9,
    available_quantity: 15,
    quantity_unit: "bowls",
  },
  {
    id: "food-turkey-sandwich",
    name_of_food: "Turkey sandwich",
    amount: 10,
    available_quantity: 12,
    quantity_unit: "sandwiches",
  },
  {
    id: "food-fruit-cup",
    name_of_food: "Fruit cup",
    amount: 5,
    available_quantity: 24,
    quantity_unit: "cups",
  },
  {
    id: "food-unsalted-crackers",
    name_of_food: "Unsalted crackers",
    amount: 3,
    available_quantity: 32,
    quantity_unit: "packs",
  },
  {
    id: "food-herbal-tea",
    name_of_food: "Herbal tea",
    amount: 2,
    available_quantity: 35,
    quantity_unit: "cups",
  },
  {
    id: "food-gluten-free-rice-bowl",
    name_of_food: "Gluten-free rice bowl",
    amount: 12,
    available_quantity: 10,
    quantity_unit: "portions",
  },
  {
    id: "food-dairy-free-lentil-soup",
    name_of_food: "Dairy-free lentil soup",
    amount: 9,
    available_quantity: 14,
    quantity_unit: "bowls",
  },
  {
    id: "food-low-sugar-oatmeal",
    name_of_food: "Low-sugar oatmeal",
    amount: 6,
    available_quantity: 18,
    quantity_unit: "portions",
  },
  {
    id: "food-banana",
    name_of_food: "Banana",
    amount: 2,
    available_quantity: 28,
    quantity_unit: "pieces",
  },
];

const patients = [
  {
    id: "patient-ava-mitchell",
    names: "Ava Mitchell",
    doctors_recommendation: "DEMO ONLY: Choose soft-texture meals; verify current diet and allergy orders.",
    room_id: "room-g-101",
  },
  {
    id: "patient-noah-carter",
    names: "Noah Carter",
    doctors_recommendation: "DEMO ONLY: Choose low-sodium options if allowed by the current care plan.",
    room_id: "room-g-102",
  },
  {
    id: "patient-maya-chen",
    names: "Maya Chen",
    doctors_recommendation: "DEMO ONLY: Choose lower-sugar options if allowed by the current care plan.",
    room_id: "room-g-103",
  },
  {
    id: "patient-luca-diaz",
    names: "Luca Diaz",
    doctors_recommendation: "DEMO ONLY: Verify gluten-free ingredients and prevent cross-contact.",
    room_id: "room-g-104",
  },
  {
    id: "patient-samira-ellis",
    names: "Samira Ellis",
    doctors_recommendation: "DEMO ONLY: Verify that meals are dairy-free before serving.",
    room_id: "room-g-105",
  },
  {
    id: "patient-oliver-ford",
    names: "Oliver Ford",
    doctors_recommendation: "DEMO ONLY: Offer clear liquids only if currently ordered by the care team.",
    room_id: "room-g-106",
  },
  {
    id: "patient-chloe-green",
    names: "Chloe Green",
    doctors_recommendation: "DEMO ONLY: Choose soft-texture snacks; verify current diet and allergy orders.",
    room_id: "room-g-107",
  },
  {
    id: "patient-ethan-hall",
    names: "Ethan Hall",
    doctors_recommendation: "DEMO ONLY: Follow the current care-team diet and allergy orders.",
    room_id: "room-g-108",
  },
  {
    id: "patient-grace-ingram",
    names: "Grace Ingram",
    doctors_recommendation: "DEMO ONLY: Verify that meals are lactose-free before serving.",
    room_id: "room-s-201",
  },
  {
    id: "patient-isaac-james",
    names: "Isaac James",
    doctors_recommendation: "DEMO ONLY: Follow the current care-team diet and allergy orders.",
    room_id: "room-s-202",
  },
  {
    id: "patient-zoe-kim",
    names: "Zoe Kim",
    doctors_recommendation: "DEMO ONLY: Choose soft-texture meals; verify current diet and allergy orders.",
    room_id: "room-s-203",
  },
  {
    id: "patient-leo-martin",
    names: "Leo Martin",
    doctors_recommendation: "DEMO ONLY: Follow the current care-team diet and allergy orders.",
    room_id: "room-s-204",
  },
  {
    id: "patient-nora-patel",
    names: "Nora Patel",
    doctors_recommendation: "DEMO ONLY: Follow the current care-team diet and allergy orders.",
    room_id: "room-s-205",
  },
  {
    id: "patient-eli-quinn",
    names: "Eli Quinn",
    doctors_recommendation: "DEMO ONLY: Check current diet and allergy orders before serving fruit.",
    room_id: "room-s-206",
  },
  {
    id: "patient-ruby-singh",
    names: "Ruby Singh",
    doctors_recommendation: "DEMO ONLY: Choose lower-sodium snacks if allowed by the current care plan.",
    room_id: "room-p-301",
  },
  {
    id: "patient-theo-walker",
    names: "Theo Walker",
    doctors_recommendation: "DEMO ONLY: Serve drinks only as permitted by current fluid orders.",
    room_id: "room-p-302",
  },
  {
    id: "patient-ava-young",
    names: "Ava Young",
    doctors_recommendation: "DEMO ONLY: Verify gluten-free ingredients and prevent cross-contact.",
    room_id: "room-p-303",
  },
  {
    id: "patient-milo-brooks",
    names: "Milo Brooks",
    doctors_recommendation: "DEMO ONLY: Verify that meals are dairy-free before serving.",
    room_id: "room-p-304",
  },
  {
    id: "patient-isla-cole",
    names: "Isla Cole",
    doctors_recommendation: "DEMO ONLY: Choose lower-sugar options if allowed by the current care plan.",
    room_id: "room-r-401",
  },
  {
    id: "patient-ben-rivera",
    names: "Ben Rivera",
    doctors_recommendation: "DEMO ONLY: Check current diet and allergy orders before serving fruit.",
    room_id: "room-r-402",
  },
];

async function main() {
  const [deletedOrders] = await prismaInstance.$transaction(
    [
      prismaInstance.orders.deleteMany(),
      prismaInstance.patient.deleteMany({
        where: { id: { in: legacySeedIds(3) } },
      }),
      prismaInstance.rooms.deleteMany({
        where: { id: { in: legacySeedIds(1) } },
      }),
      prismaInstance.foods.deleteMany({
        where: { id: { in: legacySeedIds(2) } },
      }),
      prismaInstance.rooms.createMany({ data: rooms, skipDuplicates: true }),
      prismaInstance.foods.createMany({ data: foods, skipDuplicates: true }),
      prismaInstance.patient.createMany({ data: patients, skipDuplicates: true }),
    ],
    { maxWait: 15000, timeout: 60000 },
  );

  console.log(
    `Seed complete: deleted ${deletedOrders.count} orders; 20 rooms, patients, and foods are available.`,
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
