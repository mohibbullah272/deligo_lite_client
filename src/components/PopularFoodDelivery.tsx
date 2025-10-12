import { IRestaurant } from "@/types/types";
import Heading from "./ui/Heading";
import FoodCard from "./shared/FoodCard";


const PopularFoodDeliveryCard = async() => {
    const res = await fetch(`https://deligo-lite-server.onrender.com/restaurants`,{
       next:{
        revalidate:300
       }
    })
    const data = await res.json()
    const restaurants = data.data
  
    return (
        <div className="my-10 max-w-7xl mx-auto"> 
            <Heading title="Food Delivery
" description="Order from your favorite restaurants & enjoy seamless food delivery"></Heading>

<div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:grid-cols-3 px-5 my-10">
    {
        restaurants.slice(0,3).map((restaurant:IRestaurant)=><FoodCard key={restaurant._id} restaurant={restaurant}></FoodCard>)
    }
</div>
        </div>
    );
};

export default PopularFoodDeliveryCard;