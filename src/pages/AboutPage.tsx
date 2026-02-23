import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SectionHeading from '@/components/SectionHeading';
import WhatsAppButton from '@/components/WhatsAppButton';
import { motion } from 'motion/react';
import { Award, Users, Clock, ShieldCheck } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-20">
        {/* Header */}
        <div className="bg-primary text-white py-20 px-4 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556910103-1c02745a30bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-20"></div>
          <div className="relative z-10 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">About Royal Kitchen</h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              A tradition of excellence in Nigerian catering and hospitality.
            </p>
          </div>
        </div>

        {/* Story Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-serif text-primary mb-6">Our Story</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Founded with a passion for authentic flavors and exceptional service, Royal Kitchen & Foods Company Limited 
                has grown to become one of Lagos's most trusted catering services. Our journey began with a simple mission: 
                to bring the "fresh taste that makes us different" to every table we serve.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Located in Akoka, Lagos, we have served thousands of satisfied clients, from intimate family gatherings 
                to large-scale corporate events. We pride ourselves on our attention to detail, hygiene standards, 
                and the ability to create culinary experiences that leave a lasting impression.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
              <div className="bg-orange-50 p-8 rounded-2xl border border-orange-100">
                <h3 className="text-2xl font-bold font-serif text-primary mb-4">Our Mission</h3>
                <p className="text-gray-700">
                  At Royal Kitchen, we make every meal fresh, tasty, and true to Nigerian flavor. 
                  Our mission is simply to serve food that’s delicious, healthy, and affordable, with care and excellence.
                </p>
              </div>
              <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                <h3 className="text-2xl font-bold font-serif text-primary mb-4">Our Vision</h3>
                <p className="text-gray-700">
                  To be the go-to spot for real Nigerian meals, known for great taste, consistency, and genuine care in every dish we serve.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <SectionHeading title="Meet Our Leadership" subtitle="The Team Behind The Taste" center />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 justify-center">
              {[
                { 
                  name: "Ishola Adewale Royal", 
                  role: "Director", 
                  image: "/team/ishola-adewale-royal.jpg" 
                },
                { 
                  name: "Fredrick Adewoyin Royals", 
                  role: "General Manager", 
                  image: "/team/fredrick-adewoyin-royals.jpg" 
                },
                { 
                  name: "Aina Adewale", 
                  role: "Head Culinary Operations", 
                  image: "/team/aina-adewale.jpg" 
                },
                { 
                  name: "Emmanuel Remilekun Adedayo", 
                  role: "Chief Procurement Manager", 
                  image: "/team/emmanuel-remilekun-adedayo.jpg" 
                },
                { 
                  name: "Ishola Olaronke", 
                  role: "Chief Auditor/Accountant", 
                  image: "/team/ishola-olaronke.jpg" 
                }
              ].map((member, i) => (
                <motion.div 
                  key={i}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group hover:shadow-xl transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="aspect-[3/4] overflow-hidden bg-gray-200 relative">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      onError={(e) => {
                        e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=1a1a1a&color=fff&size=256`;
                      }}
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-6 text-center relative">
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-1 bg-secondary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <h3 className="text-xl font-bold font-serif text-primary mb-1">{member.name}</h3>
                    <p className="text-secondary font-medium text-sm uppercase tracking-wider">{member.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-primary text-white py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <SectionHeading title="Why Choose Us" subtitle="Our Core Values" light center />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
              {[
                { icon: Award, title: "Quality First", desc: "We never compromise on the quality of ingredients or preparation methods." },
                { icon: ShieldCheck, title: "Hygiene Standards", desc: "We maintain strict hygiene protocols in our kitchen and service delivery." },
                { icon: Clock, title: "Reliability", desc: "We respect your time and schedule, ensuring prompt delivery and setup." },
                { icon: Users, title: "Customer Focus", desc: "Your satisfaction is our priority. We listen and adapt to your needs." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4">
                    <item.icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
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

export default AboutPage;
