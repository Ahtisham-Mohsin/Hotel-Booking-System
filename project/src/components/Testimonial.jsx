import React, { useEffect, useState } from "react";
import "./testimonial.css";
import bgImg from "../assets/bg.jpg";
import guest1 from "../assets/guest1.mp4";
import guest2 from "../assets/guest2.mp4";
import guest3 from "../assets/guest3.mp4";

const Testimonial = () => {
  const testimonials = [
    {
      id: 1,
      text: "An unforgettable experience! The service and ambiance were beyond expectations.",
      video: guest1,
      rating: 5,
    },
    {
      id: 2,
      text: "The staff was incredibly helpful and the rooms were spacious and clean.",
      video: guest2,
      rating: 4,
    },
    {
      id: 3,
      text: "From check-in to check-out, everything was perfect. Highly recommended!",
      video: guest3,
      rating: 5,
    },
  ];
    const [current, setCurrent] = useState(0);
useEffect(() => {
    const timer = setInterval(() => {
      nextTestimonial();
    }, 8000); 

    return () => clearInterval(timer);
  }, []); 

const nextTestimonial = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };  
  const { text, video, rating } = testimonials[current];

  return (
    <div
      className="testimonialp"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      
      <div className="overlay"></div>

      <div className="testimonial-content">
        <div className="testimonialhead">
          <h1>Testimonials</h1>
        </div>

        <div className="testimonialch">

          <div className="testimonial-container">
            <div className="testimonial-left">
              <h3>Guest Review</h3>
              <p>{text}</p>
              <div className="stars">{"★".repeat(rating)}</div>
            </div>

            <div className="testimonial-right">
              <video key={video} controls autoPlay muted loop>
                <source src={video} type="video/mp4" />
              </video>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Testimonial;
