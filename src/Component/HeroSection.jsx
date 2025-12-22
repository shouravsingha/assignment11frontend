import React from 'react';
import { NavLink } from 'react-router';

const HeroSection = () => {
    return (
        <div>
            <div
                className="hero min-h-screen"
                style={{
                    backgroundImage:
                        "url(https://i.ibb.co.com/WvRVpJWx/tim-marshall-c-Atz-HUz7-Z8g-unsplash.jpg)",
                }}
            >
                <div className="hero-overlay"></div>
                <div className="hero-content text-neutral-content text-center">
                    <div className="max-w-md">
                        <h1 className="mb-5 text-5xl font-bold">Donate Blood, Save Lives</h1>
                        <p className="mb-5">
                            Connect donors with people who need blood urgently.
                        </p>
                        <div className='flex flex-row gap-2 justify-center'>
                            <NavLink to='/register'><button className="btn btn-primary">Join as a Donor</button></NavLink>
                            <NavLink to=""><button className="btn btn-primary">Search Donors</button></NavLink>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;