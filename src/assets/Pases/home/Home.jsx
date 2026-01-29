import React from 'react';

import Nav from '../../Components/Navbar/Nav';
import homeCSS from './../home/Home.module.css';




import "Swiper/css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";





import heroImg from './../../images/man128.png';
import aboutImg from './../../images/about.jpg';
import skillsImg from './../../images/client-logo-1.png';
import portfolio1 from './../../images/woman99.jpg';
import portfolio2 from './../../images/client-logo-2.png';
import portfolio3 from './../../images/client-logo-4.png';
import portfolio4 from './../../images/client-logo-4.png';
import portfolio5 from './../../images/client-logo-4.png';
import portfolio6 from './../../images/woman99.jpg';
import brandlogo1 from './../../images/client-logo-1.png';
import brandlogo2 from './../../images/client-logo-2.png';
import brandlogo3 from './../../images/client-logo-4.png';
import brandlogo4 from './../../images/client-logo-1.png';
import brandlogo5 from './../../images/client-logo-2.png';
import brandlogo6 from './../../images/client-logo-4.png';




import testimonialsimage01 from './../../images/23woman.jpg';



function Home() {
  return (
    <div>
      <Nav />
      <div className={homeCSS.header_wrapper}>
        <div className={homeCSS.header_content}>
          <h1>Passionate<br /><span>UI/UX Designer</span></h1>
          <span className="tag_line">Elevating user experiences with creative UI/UX Designer</span>
          <p>I am freelancer Ux designer basedin new York<br /> USA. I have worked with startup and stablish companies.<br /> </p>

          <div className={homeCSS.social_conteact}>
            <p><span>Email|rk@gmail.com</span></p>
            <p><span>Phone No. 2344667</span></p>
          </div>
          <div className={homeCSS.header_btns}>
            <button>Download CV</button>
            <button>Hire Me</button>
          </div>



          <div className={homeCSS.header_image}>
            <img src={heroImg} alt="Hero-image" />
          </div>


        </div>

      </div>
      <section>
        <div className={homeCSS.services_cards}>

          <div className={homeCSS.service_card}>
            <i className="ri-checkbox-circle-fill"></i>
            <div className={homeCSS.service_details}>
              <h4>Passionate<br /><span>UI/UX Designer</span></h4>
              <p>Creative website for you</p>
            </div>
            <i className="ri-arrow-right-s-line"></i>


          </div>
          <div className={homeCSS.service_card}>
            <i className="ri-checkbox-circle-fill"></i>
            <div className={homeCSS.service_details}>
              <h4>Passionate<br /><span>UI/UX Designer</span></h4>
              <p>Creative website for you</p>
            </div>
            <i className="ri-arrow-right-s-line"></i>


          </div>
          <div className={homeCSS.service_card}>
            <i className="ri-checkbox-circle-fill"></i>
            <div className={homeCSS.service_details}>
              <h4>Passionate<br /><span>UI/UX Designer</span></h4>
              <p>Creative website for you</p>
            </div>
            <i className="ri-arrow-right-s-line"></i>


          </div>
        </div>
      </section>
      <section>

      </section>
      <section>
        <div className={homeCSS.about_wrapper}>
          <div className={homeCSS.about_header}>
            <img src={aboutImg} alt="aboutheader-image" />
          </div>
          <div className={homeCSS.about_content}>
            <small className="title">About Me</small>
            <h2>Need Creative Design?<br /><span>I Can Help You !!</span></h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo
              delectus quo, nobis doloribus.
            </p>
            <h3>You can also fello me also here</h3>
            <div className={homeCSS.social_accounts}>
              <div className={homeCSS.social_accounts_card}>
                <i className="ri-dribbble-line"></i>
                <h2>Dribbble</h2>


              </div>
              <div className={homeCSS.social_accounts_card}>
                <i className="ri-behance-line"></i>
                <h2>Behance</h2>

              </div>
              <div className={homeCSS.social_accounts_card}>
                <i className="ri-instagram-line"></i>
                <h2>Instagram</h2>

              </div>
            </div>


          </div>

        </div>
      </section>
      <section>
        <div className={homeCSS.skills_wrapper}>
          <div className={homeCSS.skills_header}>
            <small className="title">My skills</small>
            <h3>Whats my Designs<br />skill included</h3>

            <p>Creative website for you</p>
            <div className={homeCSS.skills_container}>
              <div className={homeCSS.skills_lines}>
                <div className={homeCSS.skills_line}>
                  <div className={homeCSS.skills_line_progress}>
                    <p>Photoshop</p>
                    <p>80%</p>
                  </div>

                  <div className={homeCSS.line}></div>


                </div>


                <div className={homeCSS.skills_line}>
                  <div className={homeCSS.skills_line_progress}>
                    <p>UI / UX Designer</p>
                    <p>70%</p>
                  </div>
                  <div className={homeCSS.line}> </div>
                </div>
                <div className={homeCSS.skills_line}>
                  <div className={homeCSS.skills_line_progress}>
                    <p>UI / UX Designer</p>
                    <p>70%</p>
                  </div>
                  <div className={homeCSS.line}> </div>
                </div>
              </div>

            </div>

          </div>


          <div className={homeCSS.skills_cards}>
            <div className={homeCSS.skills_card}>
              <div className={homeCSS.skills_image}>
                <img src={skillsImg} alt="Hero-image" />
                <h2>Ux/UI Design</h2>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. nobis doloribus.
                </p>

              </div>
            </div>
            <div className={homeCSS.skills_card}>
              <div className={homeCSS.skills_image}>
                <img src={skillsImg} alt="Hero-image" />
                <h2>web Design</h2>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. nobis doloribus.
                </p>
              </div>

            </div>
            <div className={homeCSS.skills_card}>
              <div className={homeCSS.skills_image}>
                <img src={skillsImg} alt="Hero-image" />
                <h2>motion design</h2>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. nobis doloribus.
                </p>

              </div>
            </div>
            <div className={homeCSS.skills_card}>
              <div className={homeCSS.skills_image}>
                <img src={skillsImg} alt="Hero-image" />
                <h2>Ux/UI Design</h2>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. nobis doloribus.
                </p>

              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className={homeCSS.project_wrapper}>

          <small className="title">My skills</small>
          <h2>My Pojects</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. nobis doloribus.
          </p>

          <div className={homeCSS.project_cards}>
            <div className={homeCSS.project_card}>

              <img src={portfolio1} alt="Projects-image" />
              <div className={homeCSS.project_information}>
                <h3>Urban Experience</h3>
                <p>
                  Photography
                </p>
              </div>

            </div>



            <div className={homeCSS.project_card}>

              <img src={portfolio2} alt="Projects-image" />
              <div className={homeCSS.project_information}>
                <h3>Project Info</h3>
                <p>
                  Lorem ipsum dolor sit amet consectet nobis doloribus.
                </p>
              </div>
            </div>



            <div className={homeCSS.project_card}>

              <img src={portfolio3} alt="Projects-image" />
              <div className={homeCSS.project_information}>
                <h3>Urban Experience</h3>
                <p>
                  Lorem ipsum dolor sit amet consectet nobis doloribus.
                </p>
              </div>


            </div>

            <div className={homeCSS.project_card}>

              <img src={portfolio4} alt="Projects-image" />
              <div className={homeCSS.project_information}>
                <h3>Urban Experience</h3>
                <p>
                  Lorem ipsum dolor sit amet consectet nobis doloribus.
                </p>
              </div>

            </div>


            <div className={homeCSS.project_card}>

              <img src={portfolio5} alt="Projects-image" />
              <div className={homeCSS.project_information}>
                <h3>Urban Experience</h3>
                <p>
                  Lorem ipsum dolor sit amet consectet nobis doloribus.
                </p>


              </div>
            </div>

            <div className={homeCSS.project_card}>

              <img src={portfolio6} alt="Projects-image" />
              <div className={homeCSS.project_information}>
                <h3>Urban Experience</h3>
                <p>
                  Lorem ipsum dolor sit amet consectet nobis doloribus.
                </p>


              </div>
            </div>
          </div>
        </div>





      </section>
      <section>
        <div className={homeCSS.brands_wrapper}>

          <small className="title">My Brands Logo</small>
          <h2>My Brands Logo</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. nobis doloribus.
          </p>

          <div className={homeCSS.brands}>
            <div className={homeCSS.brand}>

              <img src={brandlogo1} alt="Projects-image" />


            </div>
            <div className={homeCSS.brand}>

              <img src={brandlogo2} alt="Projects-image" />


            </div>
            <div className={homeCSS.brand}>

              <img src={brandlogo3} alt="Projects-image" />


            </div>

            <div className={homeCSS.brand}>

              <img src={brandlogo4} alt="Projects-image" />


            </div>
            <div className={homeCSS.brand}>

              <img src={brandlogo5} alt="Projects-image" />


            </div>
            <div className={homeCSS.brand}>

              <img src={brandlogo6} alt="Projects-image" />


            </div>

          </div>
        </div>

      </section>
      <section>

        <div className={homeCSS.testimonials_wrapper}>
          <h2>What my Client say About My company</h2>
          <div className={homeCSS.testimonials_container}>
            <div className={homeCSS.testimonial_image}>

              <img src={testimonialsimage01} alt="Projects-image" />

            </div>



            <div className={homeCSS.testimonials_info}>
              <Swiper
                slidesPerView={1}
                spaceBetween={10}
                autoplay={{ delay: 2500, }}
                loop={true}
                modules={[Autoplay]}
                className={homeCSS.swiper}
              >


                <SwiperSlide>
                  <div className={homeCSS.testimonials}>
                    <p>“Lorem ipsum dolor sit amet consectetur adipisicing elit nobis doloribus.”</p>
                    <div className={homeCSS.testimonials_profile}>
                      <h5>Johan Dane</h5>
                      <p>CEO at JDK Fashion</p>
                    </div>
                  </div>

                </SwiperSlide>
                <SwiperSlide>
                  <div className={homeCSS.testimonials}>
                    <p>“Great service and amazing quality, highly recommend!”</p>
                    <div className={homeCSS.testimonials_profile}>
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
      <section>
        <div className={homeCSS.contacts_wrapper}>
          <h2>Get In Touch</h2>
          <div className={homeCSS.contacts_cards}>

            <div className={homeCSS.contacts_card}>
              <i className="ri-phone-line"></i>

              <h5>Call Us</h5>
              <p>123-456-7899</p>
            </div>
            <div className={homeCSS.contacts_card}>
              <i className="ri-mail-line"></i>

              <h5>Mail Us</h5>
              <p>Johan@gmail.com</p>
            </div>
          </div>



        </div>


      </section>

    </div>
  )
}

export default Home