import RideShareForm from "@/components/RideShareForm";
import Heading from "@/components/ui/Heading";


const RidesPage = () => {
    return (
        <div className="my-10">
     <Heading title="Swift Ride" description="Quick, reliable, and effortless rides — get where you need to go with just a tap"></Heading>



      <div className=" min-h-dvh">
      <RideShareForm></RideShareForm>   
        </div> 
        </div>
    );
};

export default RidesPage;