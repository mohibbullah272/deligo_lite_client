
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

 export  interface Ride {
    _id: string;
    customerName: string;
    pickup: string;
    userEmail: string;
    destination: string;
    vehicleType: string;
    driverName: string;
    fare: number;
    estimatedArrival: string;
    createdAt: string;
    updatedAt: string;
  }
  
 export interface RideDetailsModalProps {
    isOpen: boolean;
    onClose: () => void;
    rideId: string | null;
  }
  