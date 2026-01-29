import React from 'react';
import "Swiper/css";

import { Swiper, SwiperSlide } from "swiper/react";
import {Autoplay} from "swiper/modules";

import testimonialsimage01 from './../../images/23woman.jpg';
import testimonialsCSS from './../testimonials/Testimonials.module.css';

  

function Testimonials() {
    return (
        <section>

        <div className={testimonialsCSS.testimonials_wrapper}>
          <h2>What my Client say About My company</h2>
          <div className={testimonialsCSS.testimonials_container}>
            <div className={testimonialsCSS.testimonial_image}>

              <img src={testimonialsimage01} alt="Projects-image" />

            </div>
            
            

            <div className={testimonialsCSS.testimonials_info}>
            <Swiper 
            slidesPerView={1}
            spaceBetween={10}
            autoplay={{ delay: 2500, }}
                 loop={true}
                  modules={[Autoplay]}
            className={testimonialsCSS.swiper}
            >
  

  <SwiperSlide>
    <div className={testimonialsCSS.testimonials}>
      <p>“Lorem ipsum dolor sit amet consectetur adipisicing elit nobis doloribus.”</p>
      <div className={testimonialsCSS.testimonials_profile}>
        <h5>Johan Dane</h5>
        <p>CEO at JDK Fashion</p>
      </div>
    </div>
    
  </SwiperSlide>
  <SwiperSlide>
  <div className={testimonialsCSS.testimonials}>
      <p>“Great service and amazing quality, highly recommend!”</p>
      <div className={testimonialsCSS.testimonials_profile}>
        <h5>Sarah Lee</h5>
        <p>Founder at Bright Studio</p>
      </div>
    </div>
    </SwiperSlide>
   
    
  
  
</Swiper>

            </div>
          </div>
          </div>
         
      </section>
    
)
}

export default Testimonials