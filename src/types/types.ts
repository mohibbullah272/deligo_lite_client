// types/restaurant.ts
export interface IMenu {
    name: string;
    price: number;
    image: string;
  }
  
  export interface IRestaurant {
    _id?: string;
    name: string;
    cuisineType: string;
    image: string;
    deliveryTime: string;
    menu: IMenu[];
    createdAt?: Date;
    updatedAt?: Date;
  }