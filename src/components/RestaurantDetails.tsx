
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { IRestaurant } from '@/types/types';
import { toast } from 'sonner';
import { placeOrders } from './helpers/handleApiCalls';
import { useSession } from 'next-auth/react';

export interface CartItem {
  name: string;
  price: number;
  quantity: number;
}

interface RestaurantPageProps {
  restaurant: IRestaurant;
}

export default function RestaurantDetails({ restaurant }: RestaurantPageProps) {

  const [cart, setCart] = useState<CartItem[]>([]);
  const user = useSession()

  const addToCart = (foodName: string, foodPrice: number) => {

    const existingItem = cart.find(item => item.name === foodName);
    
    if (existingItem) {
    
      setCart(cart?.map(item => 
        item.name === foodName 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
      ));
    } else {
   
      setCart([...cart, { name: foodName, price: foodPrice, quantity: 1 }]);
    }
  };


  const removeFromCart = (foodName: string) => {
    setCart(cart.filter(item => item.name !== foodName));
  };


  const totalPrice = cart.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);

  const handleOrder =async()=>{
try {
  if(!user.data?.user.email){
    return toast.error('please login first to place order')
  }
  const oderDetails = {
    customerName: user.data?.user.name,
    customerEmail:user.data?.user.email,
    restaurantId:restaurant._id,
    items: cart,
    totalAmount: totalPrice,
    estimatedDelivery: restaurant.deliveryTime,
  }
  const order = await placeOrders(oderDetails)
  if(order.data.restaurantId === restaurant._id){
toast.success("Thanks for purchase , order confirmed")
setCart([])
  }
} catch (error) {
  toast.error('something went wrong please try again later')
}


  }
  return (
    <div className=" px-5 space-y-5">
  
      <div className="mb-8">
        <div className="relative h-96 w-full mb-4">
          <Image
            src={restaurant.image}
            alt={restaurant.name}
            fill
            className="object-contain rounded-lg"
          />
        </div>
        
        <h1 className="text-3xl font-bold">{restaurant.name}</h1>
        <p className="text-gray-600">{restaurant.cuisineType}</p>
        <p className="text-gray-600">Delivery: {restaurant.deliveryTime}</p>
      </div>

  <div className="border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
        
        {cart.length === 0 ? (
          <p className="text-gray-500">Your cart is empty</p>
        ) : (
          <div>
       
            {cart?.map((item, index) => (
              <div key={index} className="flex justify-between items-center border-b py-2">
                <div>
                  <span className="font-medium">{item.name}</span>
                  <span className="text-gray-600 ml-2">x{item.quantity}</span>
                </div>
                
                <div className="flex items-center">
                  <span className="mr-4">{(item.price * item.quantity).toFixed(2)}tk</span>
                  <button
                    onClick={() => removeFromCart(item.name)}
                    className="text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            
   
            <div className="mt-4">
              <div className="flex justify-between text-xl font-bold">
                <span>Total:</span>
                <span>{totalPrice.toFixed(2)} tk</span>
              </div>
              
              <button onClick={handleOrder} className="w-full bg-primary text-white py-3 rounded-lg mt-4 hover:bg-gray-400">
                Place Order
              </button>
            </div>
          </div>
        )}
      </div>
   
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Menu</h2>
        
        <div className="grid gap-4">
          {restaurant?.menu?.map((food, index) => (
            <div key={index} className="border rounded-lg p-4 flex items-center">
   
              <div className="relative w-20 h-20 mr-4">
                <Image
                  src={food.image}
                  alt={food.name}
                  fill
                  className="object-cover rounded"
                />
              </div>
              
 
              <div className="flex-1">
                <h3 className="font-semibold">{food.name}</h3>
                <p className="text-green-600">{food.price} tk</p>
              </div>
       
              <button
                onClick={() => addToCart(food.name, food.price)}
                className="bg-primary text-white px-4 py-2 rounded hover:bg-gray-600"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

    
    </div>
  );
}