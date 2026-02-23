import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SectionHeading from '@/components/SectionHeading';
import WhatsAppButton from '@/components/WhatsAppButton';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServicesPage = () => {
  const categories = [
    {
      title: "Event Planning & Coordination",
      description: "We take the stress out of your events by handling every detail from start to finish.",
      items: ["Weddings", "Birthdays", "Corporate Events", "Private Parties", "Anniversaries"],
      image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Indoor Catering Services",
      description: "Perfect for intimate gatherings and professional settings where elegance is key.",
      items: ["Home Services", "Office Meals", "Board Meetings", "Special Occasions", "Buffet Service"],
      image: "https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Outdoor Catering Services",
      description: "Robust catering solutions for large crowds and open-air festivities.",
      items: ["Large Gatherings", "Festivals", "Picnics", "Pop-up Food Services", "Live Cooking Stations"],
      image: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-20">
        {/* Header */}
        <div className="bg-primary text-white py-20 px-4 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-20"></div>
          <div className="relative z-10 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Our Services</h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Comprehensive catering and event solutions tailored to your specific needs.
            </p>
          </div>
        </div>

        {/* Services List */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">
          {categories.map((category, index) => (
            <div key={index} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
              <motion.div 
                className="flex-1 w-full"
                initial={{ opacity: 0, x: index % 2 === 1 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
                />
              </motion.div>
              
              <motion.div 
                className="flex-1 w-full"
                initial={{ opacity: 0, x: index % 2 === 1 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h2 className="text-3xl font-bold font-serif text-primary mb-4">{category.title}</h2>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  {category.description}
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {category.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                      <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                        <Check size={14} className="text-secondary" />
                      </div>
                      <span className="text-gray-700 font-medium">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <Link 
                    to="/contact" 
                    className="inline-block px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
                  >
                    Book This Service
                  </Link>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <section className="bg-gray-50 py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <SectionHeading title="How We Work" subtitle="Our Process" />
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12">
              {[
                { step: "01", title: "Consultation", desc: "We discuss your needs, preferences, and budget." },
                { step: "02", title: "Planning", desc: "We create a custom menu and event plan for you." },
                { step: "03", title: "Preparation", desc: "Our chefs prepare fresh, high-quality meals." },
                { step: "04", title: "Execution", desc: "We deliver, set up, and serve with excellence." }
              ].map((item, i) => (
                <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                  <span className="text-8xl font-bold text-gray-50 absolute -top-4 -right-4 select-none group-hover:text-orange-50 transition-colors">{item.step}</span>
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold font-serif mb-3 text-primary">{item.title}</h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ServicesPage;
