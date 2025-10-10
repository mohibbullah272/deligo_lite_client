

const AllFoods = async() => {
    const res = await fetch(`http://localhost:5000/restaurants`,{next:{
        revalidate:5
    }})
    const data = await res.json()
    const restaurants = data.data
    return (
        <div>
            
        </div>
    );
};

export default AllFoods;