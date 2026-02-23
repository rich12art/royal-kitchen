import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ServiceCard from '@/components/ServiceCard';
import SectionHeading from '@/components/SectionHeading';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Utensils, CalendarDays, ChefHat, PartyPopper, ArrowRight, Star, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const HomePage = () => {
  const services = [
    {
      title: "Event Planning",
      description: "Comprehensive planning for weddings, birthdays, and corporate events. We handle the details so you can enjoy the moment.",
      icon: CalendarDays,
    },
    {
      title: "Indoor Catering",
      description: "Exquisite dining experiences for home services, office meals, and special indoor occasions with professional service.",
      icon: Utensils,
    },
    {
      title: "Outdoor Catering",
      description: "Large-scale catering for outdoor gatherings, festivals, and pop-up food services with our mobile kitchen setup.",
      icon: PartyPopper,
    },
    {
      title: "Professional Chefs",
      description: "Our culinary team brings years of experience and passion to create dishes that delight your guests.",
      icon: ChefHat,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />

        {/* Services Section */}
        <section className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <SectionHeading 
              title="Our Premium Services" 
              subtitle="What We Offer" 
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, index) => (
                <ServiceCard 
                  key={index}
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                  delay={index * 0.1}
                />
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link to="/services" className="inline-flex items-center gap-2 text-secondary font-medium hover:text-secondary/80 transition-colors group">
                View All Services <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>

        {/* About Preview Section */}
        <section className="py-20 bg-white px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div 
                className="relative"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-orange-100 rounded-full -z-10" />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gray-100 rounded-full -z-10" />
                <img 
                  src="https://images.unsplash.com/photo-1577106263724-2c8e03bfe9f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Chef plating food" 
                  className="rounded-2xl shadow-2xl w-full object-cover h-[500px]"
                />
                <div className="absolute bottom-8 left-8 bg-white p-6 rounded-xl shadow-lg max-w-xs hidden md:block">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="text-secondary fill-secondary" size={20} />
                    <Star className="text-secondary fill-secondary" size={20} />
                    <Star className="text-secondary fill-secondary" size={20} />
                    <Star className="text-secondary fill-secondary" size={20} />
                    <Star className="text-secondary fill-secondary" size={20} />
                  </div>
                  <p className="text-sm text-gray-600 font-medium">"The best catering service in Lagos! Highly recommended."</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <SectionHeading 
                  title="The Fresh Taste Makes Us Different" 
                  subtitle="About Royal Kitchen" 
                  center={false}
                  className="mb-8"
                />
                <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                  At Royal Kitchen & Foods, we believe that every meal is an opportunity to create a memory. 
                  Located in the heart of Akoka, Lagos, we have established ourselves as a premier catering service 
                  dedicated to quality, hygiene, and exceptional taste.
                </p>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Whether it's a corporate gala, a wedding reception, or an intimate family gathering, 
                  our team ensures that every detail is handled with professionalism and care.
                </p>
                
                <ul className="space-y-4 mb-8">
                  {['Fresh, locally sourced ingredients', 'Hygiene-first preparation', 'Customized menu options', 'Timely delivery and setup'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="text-secondary shrink-0" size={20} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link 
                  to="/about" 
                  className="px-8 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-all inline-block"
                >
                  Learn More About Us
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-primary relative overflow-hidden px-4 sm:px-6 lg:px-8">
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/food.png')]"></div>
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white font-serif mb-6">Ready to Plan Your Next Event?</h2>
            <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
              Let us handle the catering while you enjoy your special day. Contact us today for a custom quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact" 
                className="px-8 py-4 bg-secondary text-white rounded-full font-medium text-lg hover:bg-secondary/90 transition-all shadow-lg hover:shadow-orange-500/20"
              >
                Book Now
              </Link>
              <a 
                href="tel:08068477033" 
                className="px-8 py-4 bg-transparent border border-white/30 text-white rounded-full font-medium text-lg hover:bg-white/10 transition-all"
              >
                Call 0806 847 7033
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default HomePage;
