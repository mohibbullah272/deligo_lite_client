"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {  useEffect, useState } from "react";
import { availableRide, ConfirmRideApi } from "./helpers/handleApiCalls";
import {  getVehicleIcon, getVehicleTypeText } from "./helpers/RideCardSwitch";
import { toast } from "sonner";
import { useSession } from "next-auth/react";

const formSchema = z.object({
  pickup: z.string(),
  destination: z.string(),
  vehicleType: z.enum(["car", "bike", "auto"]),
});

const RideShareForm = () => {
  const [pickup, setPickup] = useState<string>("");
  const [pickupSuggestions, setPickupSuggestions] = useState<any[]>([]);
  const [destination, setDestination] = useState<string>("");
  const [destinationSuggestions, setDestinationSuggestions] = useState<any[]>([]);
    const [rideDetails,setRideDetails]= useState({})
    const [riders,setRiders]=useState<any[]>([])

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pickup: "",
      destination: "",
      vehicleType: "bike",
    },
  });


  useEffect(() => {
    const timeout = setTimeout(async () => {
      if (pickup.length > 2) {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${pickup}&format=json&addressdetails=1&limit=5`
        );
        const data = await res.json();
        setPickupSuggestions(data);
      } else {
        setPickupSuggestions([]);
      }
    }, 400);

    return () => clearTimeout(timeout);
  }, [pickup]);


  useEffect(() => {
    const timeout = setTimeout(async () => {
      if (destination.length > 2) {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${destination}&format=json&addressdetails=1&limit=5`
        );
        const data = await res.json();
        setDestinationSuggestions(data);
      } else {
        setDestinationSuggestions([]);
      }
    }, 400);

    return () => clearTimeout(timeout);
  }, [destination]);
const user = useSession()
  const handleConfirmRide = async(rider:any)=>{
    if(!user.data?.user.email){
      return toast.error('please login first to confirm ride')
    }
    const confirmRide ={
       ...rideDetails,
        ...rider,
        customerName:user?.data?.user?.name, 
        userEmail:user?.data?.user?.email
    }
  try {
   const result = await ConfirmRideApi(confirmRide)
if(result.success === true){
    setRiders([])
    setRideDetails({})
    setPickup('')
    setDestination('')
    toast.success("booking successful")
}
  } catch (error) {
  toast.error("something went wrong")
  }
  }

 async function onSubmit(values: z.infer<typeof formSchema>) {
    
    setRideDetails(values)
    try {
        const data = await availableRide(values.vehicleType)
     setRiders(data)
    } catch (error) {
        console.log(error)

    }

  }

  return (
    <div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-8 max-w-4xl mx-auto px-5"
        >
       
          <FormField
            control={form.control}
            name="pickup"
            render={({ field }) => (
              <FormItem className="relative">
                <FormLabel>Pickup Location</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    value={pickup}
                    required
                    onChange={(e) => {
                      field.onChange(e); 
                      setPickup(e.target.value);
                    }}
                    className="border-2 border-gray-950"
                    placeholder="Enter your pickup location"
                  />
                </FormControl>

   
                {pickupSuggestions.length > 0 && (
                  <div className="absolute bg-white border rounded-md shadow top-full left-0 right-0 mt-1 z-10 max-h-48 overflow-y-auto">
                    {pickupSuggestions.map((sug) => (
                      <div
                        key={sug.place_id}
                        onClick={() => {
                          setPickup(sug.display_name);
                          form.setValue("pickup", sug.display_name);
                          setPickupSuggestions([]);
                        }}
                        className="p-2 hover:bg-gray-100 cursor-pointer text-sm"
                      >
                        {sug.display_name}
                      </div>
                    ))}
                  </div>
                )}

                <FormDescription className="sr-only">
                  Your pickup location
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="destination"
            render={({ field }) => (
              <FormItem className="relative">
                <FormLabel>Destination</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    required
                    value={destination}
                    onChange={(e) => {
                      field.onChange(e);
                      setDestination(e.target.value);
                    }}
                    className="border-2 border-gray-950"
                    placeholder="Enter your destination"
                  />
                </FormControl>

       
                {destinationSuggestions.length > 0 && (
                  <div className="absolute bg-white border rounded-md shadow top-full left-0 right-0 mt-1 z-10 max-h-48 overflow-y-auto">
                    {destinationSuggestions.map((sug) => (
                      <div
                        key={sug.place_id}
                        onClick={() => {
                          setDestination(sug.display_name);
                          form.setValue("destination", sug.display_name);
                          setDestinationSuggestions([]);
                        }}
                        className="p-2 hover:bg-gray-100 cursor-pointer text-sm"
                      >
                        {sug.display_name}
                      </div>
                    ))}
                  </div>
                )}

                <FormDescription className="sr-only">
                  Your destination location
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

 
          <FormField
            control={form.control}
            name="vehicleType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Vehicle Type</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  value={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="px-5 border-2 border-gray-950">
                      <SelectValue placeholder="Select vehicle type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="bike">Bike</SelectItem>
                    <SelectItem value="auto">Auto</SelectItem>
                    <SelectItem value="car">Car</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button className="w-full" type="submit">
            Available Rides
          </Button>
        </form>
      </Form>
      {riders && riders.map((rider,idx)=><div className="max-w-4xl mt-10 mx-auto" key={idx} >

      <div className={`p-6 rounded-xl border-2  shadow-sm hover:shadow-md transition-shadow duration-300`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className="border-4 p-2 rounded-full border-black">
          {getVehicleIcon(rider.vehicleType)}
          </span>
          <span className="text-lg font-semibold text-gray-800 capitalize">
            {getVehicleTypeText(rider.vehicleType)}
          </span>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900">
            ${rider.fare}
          </div>
          <div className="text-sm text-gray-500">Fare</div>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Driver:</span>
          <span className="font-medium text-gray-800">{rider.driverName}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Arrival:</span>
          <span className="font-medium text-green-600">{rider.estimatedArrival}</span>
        </div>
        <div className="flex justify-end my-2">
            <Button onClick={()=>handleConfirmRide(rider)}>Book Now</Button>
        </div>
      </div>
    </div>
      </div>)

      }
    </div>
  );
};

export default RideShareForm;
