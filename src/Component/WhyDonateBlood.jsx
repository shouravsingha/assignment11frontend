import React from 'react';
import { FaHeartbeat, FaHandsHelping, FaBolt, FaGlobe } from 'react-icons/fa';

const WhyDonateBlood = () => {
    const cards = [
        {
            icon: <FaHeartbeat className="text-red-500 w-12 h-12" />,
            title: "Safe Blood Donation",
            text: "Every donation follows strict safety protocols to ensure both donor and recipient are protected.",
        },
        {
            icon: <FaHandsHelping className="text-blue-500 w-12 h-12" />,
            title: "Community Support",
            text: "Your blood helps patients in need, supporting families and strengthening the community.",
        },
        {
            icon: <FaBolt className="text-yellow-500 w-12 h-12" />,
            title: "Quick Emergency Response",
            text: "Donated blood is ready for emergencies, saving lives when every second counts.",
        },
        {
            icon: <FaGlobe className="text-green-500 w-12 h-12" />,
            title: "Nationwide Coverage",
            text: "Blood donations reach hospitals across the country, helping patients wherever they are.",
        },
    ];

    return (
        <section className="py-12">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-10">Why Donate Blood</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {cards.map((card, index) => (
                        <div
                            key={index}
                            className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300"
                        >
                            {card.icon}
                            <h3 className="text-xl font-semibold mt-4">{card.title}</h3>
                            <p className="text-gray-600 mt-2">{card.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyDonateBlood;
