import React from 'react';
import Heading from './ui/Heading';
import RideShareForm from './RideShareForm';

const RideShare = () => {
    return (
        <div className='my-10 max-w-7xl mx-auto'>
            <Heading title='Ride Sharing' description='Go anywhere with deligo lite with best vehicles at budget friendly cost'></Heading>




            <RideShareForm></RideShareForm>
        </div>
    );
};

export default RideShare;