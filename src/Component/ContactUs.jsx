import React from "react";

const ContactUs = () => {
    return (
        <section className="py-16">
            <div className="container mx-auto px-4 max-w-2xl">
                <h2 className="font-bold text-4xl text-center mb-10">
                    Contact Us
                </h2>

                <form className="flex flex-col gap-6">
                    {/* Name */}
                    <div className="flex flex-col">
                        <label className="block mb-1 font-medium">
                            Name
                        </label>
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="input input-bordered w-full"
                        />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col">
                        <label className="block mb-1 font-medium">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="Your Email"
                            className="input input-bordered w-full"
                        />
                    </div>

                    {/* Contact Number */}
                    <div className="flex flex-col">
                        <label className="block mb-1 font-medium">
                            Contact Number
                        </label>
                        <input
                            type="tel"
                            placeholder="Your Phone Number"
                            className="input input-bordered w-full"
                        />
                    </div>

                    {/* Message */}
                    <div className="flex flex-col">
                        <label className="block mb-1 font-medium">
                            Message
                        </label>
                        <textarea
                            rows="5"
                            placeholder="Your Message"
                            className="textarea textarea-bordered w-full"
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="bg-primary text-white font-semibold py-3 rounded-md hover:bg-primary-dark transition-colors"
                    >
                        Send Message
                    </button>
                </form>
            </div>
        </section>
    );
};

export default ContactUs;
