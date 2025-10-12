

export const placeOrders =async(orderDetails:any)=>{


const res = await fetch(`https://deligo-lite-server.onrender.com/orders`,{
    method:"POST",
    headers: {
        "Content-Type": "application/json",
      },
      body:JSON.stringify(orderDetails)
}
)
const data = await res.json();

return data
}


export const availableRide = async(vehicleType:string)=>{

const res = await fetch(`https://deligo-lite-server.onrender.com/rides/rider/${vehicleType}`)
const data = await res.json()

 const rider =  data.data
 return rider
}

export const ConfirmRideApi = async(payload:any)=>{
  const res = await fetch(`https://deligo-lite-server.onrender.com/rides`,{
    method:"POST",
    headers: {
        "Content-Type": "application/json",
      },
      body:JSON.stringify(payload)
}
)
const data = await res.json();

return data
}


export const getUserRide = async(email:string)=>{
  const res = await fetch(`https://deligo-lite-server.onrender.com/rides/user-ride/${email}`)
  const data = await res.json()
  const rideDetails = data.data
  return rideDetails
}
export const getUserOrder = async(email:string)=>{
  const res = await fetch(`https://deligo-lite-server.onrender.com/orders/user-order/${email}`)
  const data = await res.json()
  const orderDetails = data.data
  return orderDetails
}

export const getRideDetails = async (rideId: string) => {
  try {
      const response = await fetch(`https://deligo-lite-server.onrender.com/rides/${rideId}`);
      if (!response.ok) {
          throw new Error('Failed to fetch ride details');
      }
      const data = await response.json()
      return data.data
  } catch (error) {
      console.error('Error fetching ride details:', error);
      throw error;
  }
};
export const getOrderDetails = async (orderId: string) => {
  try {
      const response = await fetch(`https://deligo-lite-server.onrender.com/orders/${orderId}`);
      if (!response.ok) {
          throw new Error('Failed to fetch  details');
      }
      const data = await response.json()

      return data.data
  } catch (error) {
      console.error('Error fetching  details:', error);
      throw error;
  }
};