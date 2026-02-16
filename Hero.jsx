import React from "react";
import heroVideo from "../../assets/images/v2.mp4";

const Hero = () => {
  return (
    <section className="relative h-[500px] md:h-[600px] flex items-center justify-center text-white overflow-hidden rounded-xl mb-16">

      
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      
      <div className="absolute inset-0 bg-black/60"></div>

      
      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Mordern agricultural Delivered
        </h1>

        <p className="text-lg md:text-xl max-w-2xl mx-auto">
          Join 500+ successful farmers who trust Tirumala Agro. Reliablity you can count on.
        </p>
      </div>

    </section>
  );
};

export default Hero;
