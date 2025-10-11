import { Banner } from "@/components/Banner";
import PopularFoodDeliveryCard from "@/components/PopularFoodDelivery";
import RideShare from "@/components/RideShare";
import Heading from "@/components/ui/Heading";




const HomePage = () => {
    return (
        <div >
<Banner></Banner>
<PopularFoodDeliveryCard></PopularFoodDeliveryCard>
<RideShare></RideShare>
        </div>
    );
};

export default HomePage;