import { motion } from 'framer-motion';
import { features } from '../data';
import { Play } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-amber-500/20 blur-[120px]"></div>
        <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-emerald-500/20 blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Text & Features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-amber-400 font-semibold tracking-wide uppercase mb-3">About Us</h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              A True Passion for <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">
                Paws and Whiskers
              </span>
            </h3>
            
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              Founded and operated by <strong className="text-white">Shreya Mukhopadhyay</strong>, our clinic is built on a foundation of genuine love for animals. We aren't just a clinic; we are pet enthusiasts dedicated to providing a comfortable, stress-free environment for your furry friends.
            </p>

            <div className="space-y-6">
              {features.map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0 mt-1 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-amber-400 border border-white/5">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold mb-1">{feature.title}</h4>
                      <p className="text-slate-400">{feature.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>

          {/* Right: Video/Image Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative group cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Shreya's Pet Clinic"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/20 transition-colors duration-300"></div>
              
              {/* Play Button Overlay (Linking to YouTube conceptually) */}
              <a 
                href="https://www.youtube.com/@ShreyaspetzClinic" 
                target="_blank" 
                rel="noopener noreferrer"
                className="absolute inset-0 flex flex-col items-center justify-center text-center p-6"
              >
                <div className="w-20 h-20 rounded-full bg-amber-500/90 text-white flex items-center justify-center pl-2 shadow-lg group-hover:scale-110 transition-transform duration-300 backdrop-blur-sm">
                  <Play size={36} className="fill-white" />
                </div>
                <p className="text-white font-semibold mt-6 tracking-wide drop-shadow-md">
                  Watch Shreya's Pet Care Tips on YouTube
                </p>
              </a>
            </div>
            
            {/* Stats Card */}
            <div className="absolute -bottom-8 -left-8 glass-dark rounded-2xl p-6 hidden md:block">
              <div className="text-amber-400 font-bold text-4xl mb-1">5.0<span className="text-xl">⭐</span></div>
              <div className="text-slate-300 text-sm font-medium">Top Rated on Google</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
