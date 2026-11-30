import React from 'react';
import ContactForm from './ContactForm';
import ContactSection from './ContactSection';

const Contacts: React.FC = () => {
  return (
    <section className="bg-[#1e293b00]" id="contact" aria-labelledby="contact-titre">
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="md:mb-12 text-center">
          <h2 id="contact-titre" className="font-heading mb-4 font-bold tracking-tight text-white text-xl sm:text-5xl">
            CONTACT
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="order-2 md:order-1">
            <ContactForm />
          </div>
          <div className="order-1 md:order-2">
            <ContactSection />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacts;
