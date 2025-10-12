import { Clock, Car, Shield } from "lucide-react";
import Heading from "./ui/Heading";

const Feature = () => {
  return (
    <section className="py-32 max-w-7xl mx-auto px-5">
      <div >
      <Heading title="Deligo Lite" description="Experience the Difference"></Heading>
        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-3">
          <div className="bg-accent rounded-lg p-5">
            <span className="bg-background mb-8 flex size-12 items-center justify-center rounded-full">
              <Clock className="size-6" />
            </span>
            <h3 className="mb-2 text-xl font-medium">Lightning Fast</h3>
            <p className="text-muted-foreground leading-7">
              Get your food delivered in under 30 minutes or book a ride that arrives in 5. 
              Our optimized routes and real-time tracking ensure you never wait long.
            </p>
          </div>
          <div className="bg-accent rounded-lg p-5">
            <span className="bg-background mb-8 flex size-12 items-center justify-center rounded-full">
              <Car className="size-6" />
            </span>
            <h3 className="mb-2 text-xl font-medium">Dual Service</h3>
            <p className="text-muted-foreground leading-7">
              One app for both food delivery and rides. Switch seamlessly between 
              ordering from your favorite restaurants and booking reliable transportation.
            </p>
          </div>
          <div className="bg-accent rounded-lg p-5">
            <span className="bg-background mb-8 flex size-12 items-center justify-center rounded-full">
              <Shield className="size-6" />
            </span>
            <h3 className="mb-2 text-xl font-medium">Safe & Reliable</h3>
            <p className="text-muted-foreground leading-7">
              Verified drivers, live tracking, and secure payments. Your safety 
              and satisfaction are our top priorities for every delivery and ride.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Feature };