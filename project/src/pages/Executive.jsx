import React from 'react'
import { useEffect, useState } from "react";
import Img1 from '../assets/executive/img1.jpg'
import Img2 from '../assets/executive/img2.jpg'
import Img3 from '../assets/executive/img3.jpg'
import Img4 from '../assets/executive/img4.jpg'
import Img5 from '../assets/executive/img5.jpg'
import Img6 from '../assets/executive/img6.jpg'
import './deluxe.css'
import { useNavigate } from 'react-router-dom';
    
    const Executive = () => {
      const navigate=useNavigate();
          const images = [
            {
              id: 1,
              image: Img1,
             
            },
             {
              id: 2,
              image: Img2,
             
            },
             {
              id: 3,
              image: Img3,
             
            },
             {
              id: 4,
              image: Img4,
             
            },
             {
              id: 5,
              image: Img5,
             
            },
             {
              id: 6,
              image: Img6,
            }
          ];
    const [current, setCurrent] = useState(0);
          useEffect(() => {
              const timer = setInterval(() => {
                nextTestimonial();
              }, 5000); 
          
              return () => clearInterval(timer);
            }, []); 
          
          const nextTestimonial = () => {
              setCurrent((prev) => (prev + 1) % images.length);
            };  
            const { image } = images[current];
      return (
      
    <div>
          <div  className='show'>
            <img  src={image} alt="Executive Room" />
          </div>
        <div>
            <div className='showheading'>
                <h1>Executive Room</h1>
            </div>
            <div className='details'>
                <div>
                    <ul>
                        <li>Complimentary Breakfast</li>
                          <li> Well stocked mini bar</li>
                          <li> Supercharged aircon</li>
                          <li> Smart TV with MultiChoice</li>
                    </ul>
                </div>
                  <div>
                    <ul>
                        <li>Complimentary coffee & tea facilities</li>
                        <li>Telephone & safe</li>
                        <li>International plugs, USB & adapters</li>
                        <li>Walk-in rain shower</li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Jacuzzi</li>
                        <li>Hairdryer & makeup mirror</li>
                        <li>Quality bathrobes & slippers</li>
                        <li>Dinning Facility</li>
                    </ul>
                </div>
            </div>

        </div>
        <div>
            <div className='roominterior'>
                <h1>Room Interior</h1>
            </div>
            <div className='roompics'>
                <div className='roomcol1'>
                    <div>
                        <img  src={Img4} alt="Deluxe Room" />

                    </div>
                    <div>
                     <img  src={Img5} alt="Deluxe Room" />
                    </div>
                </div>
                <div className='roomcol2'>
                    <img  src={Img1} alt="Deluxe Room" />
                </div>
            </div>
        </div>
        <div className='roomipics'>
            <div className='roomicol2'>
                    <img  src={Img2} alt="Deluxe Room" />
                </div>
                <div className='roomicol1'>
                    <div>
                        <img  src={Img6} alt="Deluxe Room" />

                    </div>
                    <div>
                     <img  src={Img3} alt="Deluxe Room" />
                    </div>
                </div>
                
        </div>
        <div className='bt'>
            <button onClick={()=>navigate("/booking")}>Book Now</button>
        </div>

    </div>
      )
    }
    
    export default Executive