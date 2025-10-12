import { Banner } from "@/components/Banner";
import { Faq } from "@/components/FAQ";
import PopularFoodDeliveryCard from "@/components/PopularFoodDelivery";
import RideShare from "@/components/RideShare";

import { Feature } from "@/components/WhyChooseUs";




const HomePage = () => {
    return (
        <div >
<Banner></Banner>
<PopularFoodDeliveryCard></PopularFoodDeliveryCard>
<RideShare></RideShare>
<Feature></Feature>
<Faq></Faq>
        </div>
    );
};

export default HomePage;