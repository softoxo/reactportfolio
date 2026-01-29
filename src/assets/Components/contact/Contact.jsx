import React from 'react';
import contactsCSS from './../contact/contact.module.css';

  

function Contacts() {
    return (
        <section>
      <div className={contactsCSS.contacts_wrapper}>
      <h2>Get In Touch</h2>
      <div className={contactsCSS.contacts_cards}>

<div className={contactsCSS.contacts_card}>
  <i className="ri-phone-line"></i>
  
    <h5>Call Us</h5>
    <p>123-456-7899</p>
  </div>
  



<div className={contactsCSS.contacts_card}>
  <i className="ri-mail-line"></i>
  
    <h5>Mail Us</h5>
    <p>abc@gmail.com</p>
  </div>
  <div className={contactsCSS.contacts_card}>
  <i className="ri-behance-line"></i>
  
    <h5>Social Contact</h5>
    <p>abc@gmail.com</p>
  </div>
  
  </div>

</div>


      </section>
)
}

export default Contacts