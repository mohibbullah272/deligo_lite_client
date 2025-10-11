

export const placeOrders =async(orderDetails:any)=>{


const res = await fetch(`http://localhost:5000/orders`,{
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

const res = await fetch(`http://localhost:5000/rides/${vehicleType}`)
const data = await res.json()

 const rider =  data.data
 return rider
}

export const ConfirmRideApi = async(payload:any)=>{
  const res = await fetch(`http://localhost:5000/rides`,{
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