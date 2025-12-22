import React from 'react';

import PopularSection from '../Component/PopularSection';
import MeetOurVets from '../Component/MeetOurVets';
import WinterCareTips from '../Component/WinterCareTips';
import ServiceCategory from '../Component/ServiceCategory';
import WhyAdopt from '../Component/WhyAdopt';
import PetHeroes from '../Component/PetHeroes';
import HeroSection from '../Component/HeroSection';
import WhyDonateBlood from '../Component/WhyDonateBlood';
import ContactUs from '../Component/ContactUs';

const Home = () => {
    return (
        <div>
            <title>Home</title>
            <HeroSection></HeroSection>
            <WhyDonateBlood></WhyDonateBlood>
            <ContactUs></ContactUs>
            
        </div>
    );
};

export default Home;