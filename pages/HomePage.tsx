import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Page, Testimonial } from '../types';
import { TESTIMONIALS } from '../constants';
import { ArrowRight, CheckCircle, Leaf, Truck, Users, BarChart, ShoppingCart, Globe } from 'lucide-react';
import image from '../asset/img/home.jpg'
import farmerMarketImg from '../asset/img/Farmers-market.jpg';
import farmlogistics from '../asset/img/Agriculture-supply.jpg';
import analytics from '../asset/img/analytics.jpg';
interface HomePageProps {
  onNavigate: (page: Page) => void;
}

// Custom hook for detecting element visibility
const useInView = (options: IntersectionObserverInit = { threshold: 0.1 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.unobserve(entry.target);
      }
    }, options);

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [options]);

  // FIX: Add 'as const' to ensure a tuple type is inferred for the return value.
  // This resolves an issue where 'ref' was being incorrectly typed as 'boolean | RefObject<HTMLDivElement>'.
  return [ref, isInView] as const;
};


// Animated Section component
const AnimatedSection: React.FC<{children: React.ReactNode, className?: string}> = ({ children, className }) => {
    const [ref, isInView] = useInView({ threshold: 0.1 });
    return (
        <div
            ref={ref}
            className={`transition-all duration-1000 ${className} ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
        >
            {children}
        </div>
    );
};

// Animated Stat component
const AnimatedStat = ({ finalValue, label, symbol = '' }: { finalValue: number, label: string, symbol?: string }) => {
    const [count, setCount] = useState(0);
    const [ref, isInView] = useInView({ threshold: 0.5 });
    const duration = 1000; // 2 seconds

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const end = finalValue;
            if (start === end) return;

            const incrementTime = (duration / end);
            const timer = setInterval(() => {
                start += 10;
                setCount(start);
                if (start === end) clearInterval(timer);
            }, incrementTime);
            
            return () => clearInterval(timer);
        }
    }, [isInView, finalValue]);

    return (
        <div ref={ref} className="text-center">
            <p className="text-4xl md:text-5xl font-bold text-brand-green">
                {symbol}{count.toLocaleString()}
            </p>
            <p className="text-sm md:text-base text-brand-gray mt-2">{label}</p>
        </div>
    );
};

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
    const platformFeatures = [
        {
            key: 'marketplace',
            name: 'Marketplace',
            icon: ShoppingCart,
            title: 'A Dynamic Digital Marketplace',
            description: 'Our platform provides a seamless connection between farmers and businesses. Farmers can list their produce, set fair prices, and reach a wider audience, while businesses can source fresh, high-quality goods with complete transparency.',
            imageUrl: farmerMarketImg,
        },
        {
            key: 'logistics',
            name: 'Logistics',
            icon: Truck,
            title: 'Transparent & Efficient Logistics',
            description: 'We streamline the entire supply chain. From real-time order tracking to optimized delivery routes and cold storage solutions, our logistics network ensures produce arrives fresh and on time, every time.',
            imageUrl: farmlogistics,
        },
        {
            key: 'analytics',
            name: 'Analytics',
            icon: BarChart,
            title: 'Data-Driven Analytics',
            description: 'Empower your operations with powerful insights. Farmers can track sales trends and revenue, while businesses can monitor spending and procurement patterns, enabling smarter decisions for growth and efficiency.',
            imageUrl: analytics,
        }
    ];

    const [activeFeature, setActiveFeature] = useState(platformFeatures[0]);

    return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative text-white py-20 md:py-32">
         <div className="absolute inset-0">
          <img src={image} alt="Lush green field" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black opacity-50"></div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">Connecting Fields to Futures</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mt-4">The digital marketplace revolutionizing the agricultural supply chain. We empower farmers and provide businesses with transparent, direct access to fresh produce.</p>
          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={() => onNavigate(Page.Solutions)}
              className="bg-brand-green text-white font-bold py-3 px-8 rounded-md text-lg hover:bg-brand-dark-green transition-colors duration-300 flex items-center"
            >
              Discover Solutions <ArrowRight className="ml-2 w-5 h-5"/>
            </button>
          </div>
        </div>
      </section>

       {/* Animated Stats Section */}
      <section className="py-16 bg-brand-light-gray">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                  <AnimatedStat finalValue={5000} symbol="+" label="Farmers Empowered"/>
                  <AnimatedStat finalValue={10000} symbol="+" label="Tonnes of Produce Delivered"/>
                  <AnimatedStat finalValue={1200} symbol="₹" label="In Direct Transactions(in K)"/>
              </div>
          </div>
      </section>
      
      {/* How It Works Section */}
      <AnimatedSection className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-brand-dark">How It Works</h2>
            <p className="text-brand-gray mt-4">A streamlined process for farmers and businesses to connect and transact with ease.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-12">
            {/* For Farmers */}
            <div>
                <h3 className="text-2xl font-bold text-brand-dark mb-6 text-center md:text-left">For Farmers</h3>
                <div className="space-y-6">
                <div className="flex items-start">
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-brand-light-gray text-brand-green font-bold rounded-full mr-4">1</div>
                    <div>
                    <h4 className="font-semibold text-lg">Create Your Profile</h4>
                    <p className="text-brand-gray">Set up your farm profile with location and certifications.</p>
                    </div>
                </div>
                <div className="flex items-start">
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-brand-light-gray text-brand-green font-bold rounded-full mr-4">2</div>
                    <div>
                    <h4 className="font-semibold text-lg">List Your Products</h4>
                    <p className="text-brand-gray">Add your agricultural products with pricing and availability.</p>
                    </div>
                </div>
                <div className="flex items-start">
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-brand-light-gray text-brand-green font-bold rounded-full mr-4">3</div>
                    <div>
                    <h4 className="font-semibold text-lg">Receive Orders</h4>
                    <p className="text-brand-gray">Get orders from businesses and track them in real-time.</p>
                    </div>
                </div>
                <div className="flex items-start">
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-brand-light-gray text-brand-green font-bold rounded-full mr-4">4</div>
                    <div>
                    <h4 className="font-semibold text-lg">Grow Your Business</h4>
                    <p className="text-brand-gray">Access analytics and insights to improve your farm operations.</p>
                    </div>
                </div>
                </div>
            </div>

            {/* For Businesses */}
            <div>
                <h3 className="text-2xl font-bold text-brand-dark mb-6 text-center md:text-left">For Businesses</h3>
                <div className="space-y-6">
                <div className="flex items-start">
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-brand-light-gray text-brand-dark-green font-bold rounded-full mr-4">1</div>
                    <div>
                    <h4 className="font-semibold text-lg">Register Your Business</h4>
                    <p className="text-brand-gray">Create your business profile and verify your details.</p>
                    </div>
                </div>
                <div className="flex items-start">
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-brand-light-gray text-brand-dark-green font-bold rounded-full mr-4">2</div>
                    <div>
                    <h4 className="font-semibold text-lg">Browse Products</h4>
                    <p className="text-brand-gray">Explore products from verified farmers across the network.</p>
                    </div>
                </div>
                <div className="flex items-start">
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-brand-light-gray text-brand-dark-green font-bold rounded-full mr-4">3</div>
                    <div>
                    <h4 className="font-semibold text-lg">Place Orders</h4>
                    <p className="text-brand-gray">Order directly from farmers with transparent pricing.</p>
                    </div>
                </div>
                <div className="flex items-start">
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-brand-light-gray text-brand-dark-green font-bold rounded-full mr-4">4</div>
                    <div>
                    <h4 className="font-semibold text-lg">Manage Operations</h4>
                    <p className="text-brand-gray">Use cold storage network and analytics for efficient supply chain.</p>
                    </div>
                </div>
                </div>
            </div>
            </div>
        </div>
      </AnimatedSection>


       {/* Interactive Platform Section */}
       <AnimatedSection className="py-16 bg-brand-light-gray">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-3xl font-bold text-brand-dark">Discover Our Platform</h2>
                    <p className="text-brand-gray mt-4">An all-in-one solution built for the modern agricultural ecosystem.</p>
                </div>
                <div className="flex justify-center space-x-2 md:space-x-4 mb-8">
                    {platformFeatures.map(feature => (
                        <button 
                            key={feature.key}
                            onClick={() => setActiveFeature(feature)}
                            className={`flex items-center space-x-2 px-4 py-2 text-sm md:text-base font-semibold rounded-full transition-colors duration-300 ${activeFeature.key === feature.key ? 'bg-brand-green text-white' : 'bg-white text-brand-dark hover:bg-gray-200'}`}
                        >
                            <feature.icon className="w-5 h-5" />
                            <span>{feature.name}</span>
                        </button>
                    ))}
                </div>
                <div className="grid lg:grid-cols-2 gap-8 items-center bg-white p-8 rounded-lg shadow-lg">
                    <div>
                        <h3 className="text-2xl font-bold text-brand-dark mb-4">{activeFeature.title}</h3>
                        <p className="text-brand-gray">{activeFeature.description}</p>
                    </div>
                    <div>
                        <img src={activeFeature.imageUrl} alt={activeFeature.title} className="rounded-lg w-full h-auto object-cover" />
                    </div>
                </div>
            </div>
       </AnimatedSection>

       {/* Key Benefits Section */}
        <AnimatedSection className="py-16 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-12">
                <h2 className="text-3xl font-bold text-brand-dark">Key Benefits</h2>
                <p className="text-brand-gray mt-4">Experience the advantages of a modern, direct, and transparent agricultural marketplace.</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center p-6 bg-brand-light-gray rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                    <span className="text-4xl">💰</span>
                    <h4 className="font-bold text-lg mt-4 mb-2 text-brand-dark">Fair Pricing</h4>
                    <p className="text-brand-gray text-sm">No middlemen, better prices for both parties.</p>
                </div>
                <div className="text-center p-6 bg-brand-light-gray rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                    <span className="text-4xl">⚡</span>
                    <h4 className="font-bold text-lg mt-4 mb-2 text-brand-dark">Fast Transactions</h4>
                    <p className="text-brand-gray text-sm">Quick order processing and delivery.</p>
                </div>
                <div className="text-center p-6 bg-brand-light-gray rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                    <span className="text-4xl">📊</span>
                    <h4 className="font-bold text-lg mt-4 mb-2 text-brand-dark">Real Analytics</h4>
                    <p className="text-brand-gray text-sm">Data-driven insights for growth.</p>
                </div>
                <div className="text-center p-6 bg-brand-light-gray rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                    <span className="text-4xl">🌍</span>
                    <h4 className="font-bold text-lg mt-4 mb-2 text-brand-dark">Wide Network</h4>
                    <p className="text-brand-gray text-sm">Access to farmers and businesses nationwide.</p>
                </div>
                <div className="text-center p-6 bg-brand-light-gray rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                    <span className="text-4xl">🔒</span>
                    <h4 className="font-bold text-lg mt-4 mb-2 text-brand-dark">Secure Payments</h4>
                    <p className="text-brand-gray text-sm">Safe and verified transactions.</p>
                </div>
                <div className="text-center p-6 bg-brand-light-gray rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                    <span className="text-4xl">📱</span>
                    <h4 className="font-bold text-lg mt-4 mb-2 text-brand-dark">Mobile Ready</h4>
                    <p className="text-brand-gray text-sm">Manage business on the go.</p>
                </div>
                <div className="text-center p-6 bg-brand-light-gray rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                    <span className="text-4xl">🎯</span>
                    <h4 className="font-bold text-lg mt-4 mb-2 text-brand-dark">Targeted Reach</h4>
                    <p className="text-brand-gray text-sm">Find exactly what you need.</p>
                </div>
                <div className="text-center p-6 bg-brand-light-gray rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                    <span className="text-4xl">🚀</span>
                    <h4 className="font-bold text-lg mt-4 mb-2 text-brand-dark">Scalable Growth</h4>
                    <p className="text-brand-gray text-sm">Grow your business exponentially.</p>
                </div>
                </div>
            </div>
        </AnimatedSection>
       
       {/* Testimonials Section */}
       <AnimatedSection className="py-16 bg-brand-light-gray">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-3xl font-bold text-brand-dark">Trusted by Our Partners</h2>
                    <p className="text-brand-gray mt-4">Hear what farmers and businesses have to say about their success with BargeeFarms.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    {TESTIMONIALS.map((testimonial, index) => (
                        <div key={index} className="bg-white p-8 rounded-lg shadow-md">
                            <p className="text-brand-gray italic mb-6">"{testimonial.quote}"</p>
                            <div className="flex items-center">
                                <img src={testimonial.imageUrl} alt={testimonial.author} className="w-16 h-16 rounded-full object-cover mr-4" />
                                <div>
                                    <p className="font-bold text-brand-dark">{testimonial.author}</p>
                                    <p className="text-sm text-brand-gray">{testimonial.role}, {testimonial.company}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
       </AnimatedSection>


      {/* Call to Action Section */}
      <section className="bg-brand-dark text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-bold">Ready to Join the Revolution?</h2>
          <p className="mt-4 max-w-2xl mx-auto">Whether you're growing food or selling it, BargeeFarms is your partner in success. Get started today.</p>
          <button
              onClick={() => onNavigate(Page.ContactUs)}
              className="mt-8 bg-brand-green text-white font-bold py-3 px-8 rounded-md text-lg hover:bg-brand-dark-green transition-colors duration-300"
            >
              Contact Us
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;