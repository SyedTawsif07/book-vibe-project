import React from 'react';
import bookImg from "../../../src/assets/hero_img.jpg"

const Banner = () => {
    return (
        <div>
            <div className="hero bg-base-200 min-h-[70vh] rounded-2xl my-8 container mx-auto">
                <div className="hero-content flex-col lg:flex-row-reverse w-full justify-between">
                    <img src={bookImg}
                        className="w-full max-w-xs sm:max-w-sm rounded-lg shadow-2xl"
                    />
                    <div>
                        <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold space-y-3">Books to freshen <br /> up your bookshelf</h1>
                        <button className="btn mt-10 bg-[#23BE0A] text-white font-bold">View The List</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;