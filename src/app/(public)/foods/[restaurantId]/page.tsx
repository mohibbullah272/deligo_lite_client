import RestaurantDetails from "@/components/RestaurantDetails";


// In your Next.js page
export default async function RestaurantPage({ params }:{
  params: Promise<{ restaurantId: string }>
}) {

  const {restaurantId} = await params
  const res = await fetch(`https://deligo-lite-server.onrender.com/restaurants/${restaurantId}`);
  const restaurant = await res.json();

  
  return <RestaurantDetails restaurant={restaurant.data} />;
}