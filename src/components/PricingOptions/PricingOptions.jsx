import React, { use } from 'react';
import PricingCard from '../PricingCard/PricingCard';
import DaisyPricingCard from '../DaisyPricingCard/DaisyPricingCard';

const PricingOptions = ({pricingPromise}) => {

    const pricingData = use(pricingPromise);
    // console.log(pricingData);
    return (
        <div>
            <h2 className='text-5xl flex justify-start max-w-[1440px] mx-auto mt-5'>Get our Membership</h2>
            <div className='mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:max-w-[1440px] mx-auto'>
                {/* {
                    pricingData.map(pricing => <PricingCard key={pricing.id} pricing={pricing}></PricingCard>)
                } */}
                    {
                        pricingData.map(pricing => <DaisyPricingCard key={pricing.id} pricing={pricing}></DaisyPricingCard>)
                    }

            </div>
        </div>
    );
};

export default PricingOptions;