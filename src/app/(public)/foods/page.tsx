import FoodCard from "@/components/shared/FoodCard";
import Heading from "@/components/ui/Heading";
import { IRestaurant } from "@/types/types";


const AllFoods = async() => {
    const res = await fetch(`https://deligo-lite-server.onrender.com/restaurants`,{next:{
        revalidate:300
    }})
    const data = await res.json()
    const restaurants = data.data
    return (
        <div>
            <Heading title="Playful Youthful" description="Your go-to place for quick bites and speedy deliveries! Deligo Lite connects you to local flavors and smooth rides — because your hunger and hustle both deserve instant satisfaction."></Heading>


            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:grid-cols-3 px-5 my-10">
    {
        restaurants.map((restaurant:IRestaurant)=><FoodCard key={restaurant._id} restaurant={restaurant}></FoodCard>)
    }
</div>

        </div>
    );
};

export default AllFoods;