import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const ContactUsPage: React.FC = () => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for your message. We will get back to you shortly!');
        // In a real app, you would handle form submission here.
    };

  return (
    <div className="bg-brand-light-gray">
      <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark">Get In Touch</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mt-4 text-brand-gray">
            We’d love to hear from you. Whether you have a question about our platform, partnerships, or anything else, our team is ready to answer all your questions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 bg-white p-8 rounded-lg shadow-lg">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold text-brand-dark mb-6">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-brand-gray">Full Name</label>
                <input type="text" id="name" name="name" required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-green focus:border-brand-green"/>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-brand-gray">Email Address</label>
                <input type="email" id="email" name="email" required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-green focus:border-brand-green"/>
              </div>
               <div>
                <label htmlFor="subject" className="block text-sm font-medium text-brand-gray">Subject</label>
                <input type="text" id="subject" name="subject" required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-green focus:border-brand-green"/>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-brand-gray">Message</label>
                <textarea id="message" name="message" rows={5} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-green focus:border-brand-green"></textarea>
              </div>
              <div>
                <button type="submit" className="w-full bg-brand-green text-white font-bold py-3 px-4 rounded-md hover:bg-brand-dark-green transition-colors duration-300">
                  Submit
                </button>
              </div>
            </form>
          </div>

          {/* Contact Details */}
          <div className="bg-brand-green text-white p-8 rounded-lg flex flex-col justify-center">
            <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold">Our Office</h4>
                  <p>123 AgriTech Avenue, Fresno, CA 93722, USA</p>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="w-6 h-6 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold">Email Us</h4>
                  <p>contact@bargeefarms.com</p>
                </div>
              </div>
               <div className="flex items-start">
                <Phone className="w-6 h-6 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold">Call Us</h4>
                  <p>+1 (559) 123-4567</p>
                </div>
              </div>
            </div>
             <div className="mt-8 pt-6 border-t border-green-400">
                <h4 className="font-semibold mb-2">Business Hours</h4>
                <p>Monday - Friday: 9am - 5pm</p>
                <p>Saturday & Sunday: Closed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUsPage;
