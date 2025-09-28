import React from 'react';
import PricingFeature from './PricingFeature';

const PricingCard = ({pricing}) => {
   const{name, price, info, features} = pricing;
    return (
        <div className='flex flex-col border p-4 bg-blue-700 rounded-3xl'>
            {/* card header */}
            <div>
                <h1 className='text-5xl'>{name}</h1>
                <h4 className='text-3xl'>{price}</h4>
            </div>
            <div className='bg-blue-400 p-4 rounded-2xl mt-8 flex-1'>
                {/* card body */}
                <p>{info}</p>
                {
                    features.map((feature, index)=> <PricingFeature 
                    key={index}
                    feature={feature}></PricingFeature>)
                }
            </div>
            <button className="btn w-full mt-4">Subscribe</button>
        </div>
    );
};

export default PricingCard;