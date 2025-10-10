import RestaurantDetails from "@/components/RestaurantDetails";


// In your Next.js page
export default async function RestaurantPage({ params }:{
  params: Promise<{ restaurantId: string }>
}) {

  const {restaurantId} = await params
  const res = await fetch(`http://localhost:5000/restaurants/${restaurantId}`);
  const restaurant = await res.json();

  
  return <RestaurantDetails restaurant={restaurant.data} />;
}