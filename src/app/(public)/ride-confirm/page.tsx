"use client"
import { getUserRide, getRideDetails } from "@/components/helpers/handleApiCalls";
import RideCart from "@/components/RideCart";
import RideDetailsModal from "@/components/RideDetailsModel";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

const RideConfirmPage = () => {
    const user = useSession();
    const [rides, setRides] = useState<any[]>([]);
    const [selectedRideId, setSelectedRideId] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedRideDetails, setSelectedRideDetails] = useState<any>(null);
    const [loadingDetails, setLoadingDetails] = useState(false);

    console.log(rides);

    useEffect(() => {
        getUserRide(user.data?.user.email as string)
            .then(res => setRides(res));
    }, [user]);

    const handleCardClick = async (rideId: string) => {
        setSelectedRideId(rideId);
        setIsModalOpen(true);
        setLoadingDetails(true);
        
        try {
            // Fetch detailed ride information
            const rideDetails = await getRideDetails(rideId);
            setSelectedRideDetails(rideDetails);
        } catch (error) {
            console.error("Error fetching ride details:", error);
        } finally {
            setLoadingDetails(false);
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedRideId(null);
        setSelectedRideDetails(null);
    };

    return (
        <div>
            {rides.map((ride: any, idx) => (
                <RideCart 
                    key={ride._id || idx} 
                    ride={ride} 
                    onCardClick={handleCardClick}
                />
            ))}
            
            <RideDetailsModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                rideDetails={selectedRideDetails}
                loading={loadingDetails}
            />
        </div>
    );
};

export default RideConfirmPage;