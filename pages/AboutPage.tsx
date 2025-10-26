import React from 'react';
import { Award, Target, Users } from 'lucide-react';
import farmertablet from '../asset/img/farmer-tablet.jpg';

const AboutPage: React.FC = () => {
  const teamMembers = [
    { name: 'John Bargee', role: 'Founder & CEO', imageUrl: 'https://picsum.photos/seed/team1/400/400' },
    { name: 'Jane Smith', role: 'Head of Operations', imageUrl: 'https://picsum.photos/seed/team2/400/400' },
    { name: 'David Chen', role: 'Chief Technology Officer', imageUrl: 'https://picsum.photos/seed/team3/400/400' },
    { name: 'Maria Garcia', role: 'Lead Agronomist', imageUrl: 'https://picsum.photos/seed/team4/400/400' },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-brand-dark text-white">
        <div className="absolute inset-0">
          <img src="https://www.agunity.com/hubfs/shutterstock_1123927610-1.jpg" alt="Lush green field" className="w-full h-full object-cover opacity-30" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold">About BargeeFarms</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mt-4 text-gray-200">We are dedicated to building the last mile of agriculture, creating a transparent and equitable ecosystem for everyone.</p>
        </div>
      </section>
      
      {/* Mission & Vision Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-brand-dark mb-4">Our Mission</h2>
              <p className="text-brand-gray mb-6">To empower smallholder farmers and build trust in the global supply chain. We believe that technology can bridge the gap between rural producers and urban consumers, ensuring fair prices, reducing waste, and creating a sustainable agricultural future for generations to come.</p>
              <div className="space-y-4">
                  <div className="flex items-start">
                      <div className="p-2 bg-brand-green text-white rounded-full mr-4 mt-1"><Target size={24}/></div>
                      <div>
                          <h4 className="font-semibold text-lg">Transparency</h4>
                          <p className="text-brand-gray">Creating a fully traceable journey for every product, from seed to shelf.</p>
                      </div>
                  </div>
                   <div className="flex items-start">
                      <div className="p-2 bg-brand-green text-white rounded-full mr-4 mt-1"><Award size={24}/></div>
                      <div>
                          <h4 className="font-semibold text-lg">Empowerment</h4>
                          <p className="text-brand-gray">Providing farmers with the tools and data they need to grow their businesses.</p>
                      </div>
                  </div>
              </div>
            </div>
            <div>
              <img src={farmertablet} alt="Farmer using a tablet" className="rounded-lg shadow-xl w-full h-auto object-cover"/>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
       <section className="py-16 bg-brand-light-gray">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
          <h2 className="text-3xl font-bold text-brand-dark mb-4">Our Story</h2>
          <p className="text-brand-gray leading-relaxed">
            BargeeFarms was founded on a simple yet powerful idea: that every farmer deserves a fair chance to prosper. Our founder, John Bargee, witnessed firsthand the inefficiencies and inequalities in traditional agricultural supply chains. Middlemen took large cuts, produce was wasted, and businesses struggled to find reliable sources of high-quality goods.
            <br/><br/>
            Driven by a passion for technology and a deep respect for agriculture, he assembled a team to build a platform that would change everything. Today, BargeeFarms stands as a testament to that vision, connecting thousands of farmers directly with businesses, fostering trust, and building a more resilient food system for all.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div key={member.name} className="text-center">
                <img src={member.imageUrl} alt={member.name} className="w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full object-cover shadow-lg mb-4" />
                <h4 className="font-semibold text-lg text-brand-dark">{member.name}</h4>
                <p className="text-brand-gray">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
