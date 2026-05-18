import { PawPrint } from 'lucide-react';
import { businessDetails, navLinks } from '../data';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-slate-800 pb-12">
          
          <div className="md:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white">
                <PawPrint size={24} />
              </div>
              <span className="font-heading font-bold text-2xl text-white">
                Shreya's <span className="text-amber-500">Pet Clinic</span>
              </span>
            </div>
            <p className="text-slate-400 mb-6 max-w-sm">
              Providing compassionate veterinary care, premium styling, and luxury spa treatments for the pets of Kolkata.
            </p>
            <div className="flex gap-4">
              <a href="https://www.youtube.com/@ShreyaspetzClinic" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-colors border border-slate-800 text-sm font-medium">
                YT
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-colors border border-slate-800 text-sm font-medium">
                FB
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-colors border border-slate-800 text-sm font-medium">
                IG
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-amber-400 transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact</h4>
            <ul className="space-y-3">
              <li>{businessDetails.phone}</li>
              <li>{businessDetails.address}</li>
              <li>{businessDetails.city}</li>
              <li className="mt-4 pt-4 border-t border-slate-800 text-amber-500 font-medium">
                {businessDetails.hours}
              </li>
            </ul>
          </div>
          
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Shreya's Pet Clinic & Spa. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex items-center gap-2">
            <span>Concept Mockup by</span>
            <span className="font-bold text-slate-300">Pantechsoft</span>
          </div>
        </div>
        
        <div className="mt-6 text-center text-xs text-slate-700 max-w-2xl mx-auto">
          Disclaimer: This is a concept mockup created by Pantechsoft for demonstration purposes and is not officially affiliated with Shreya's Pet Clinic & Spa.
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
