export  interface Food {
  id: string;
  name_of_food: string;
  amount: number;
  available_quantity: number;
  quantity_unit: string;
}

export default interface IFoodRepository {
  getAvailableFood(): Promise<Food[]>
  getFoodByName(foodName: string): Promise<Food>;
  getFoodByID(id: string): Promise<Food>;

  updateFoodInventory(id: string, quantity: number): Promise<any>;
}
