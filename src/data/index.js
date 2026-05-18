import { Scissors, Syringe, HeartPulse, Stethoscope, Bone, Star, CheckCircle, Clock, MapPin, Phone } from 'lucide-react';

export const navLinks = [
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Transformations', href: '#portfolio' },
  { name: 'Reviews', href: '#testimonials' },
  { name: 'FAQ', href: '#faq' },
];

export const services = [
  {
    id: 1,
    title: 'Professional Pet Grooming',
    description: 'Full-service grooming including premium baths, haircuts, nail trimming, and ear cleaning for dogs and cats.',
    icon: Scissors,
    color: 'from-amber-400 to-amber-600',
  },
  {
    id: 2,
    title: 'Luxury Pet Spa',
    description: 'Relaxing spa treatments, ozone therapy, and soothing massages to keep your pet stress-free and healthy.',
    icon: HeartPulse,
    color: 'from-emerald-400 to-emerald-600',
  },
  {
    id: 3,
    title: 'Veterinary Consultations',
    description: 'Expert medical check-ups, diagnostics, and treatment plans ensuring your pet’s long-term wellness.',
    icon: Stethoscope,
    color: 'from-blue-400 to-blue-600',
  },
  {
    id: 4,
    title: 'Vaccination Schedules',
    description: 'Comprehensive vaccination plans for puppies, kittens, and adult pets to protect against common diseases.',
    icon: Syringe,
    color: 'from-rose-400 to-rose-600',
  },
  {
    id: 5,
    title: 'Premium Pet Accessories',
    description: 'High-quality food, treats, toys, collars, and health supplements tailored for your pet’s specific needs.',
    icon: Bone,
    color: 'from-purple-400 to-purple-600',
  },
];

export const features = [
  {
    title: 'Expert Owner-Operated Care',
    description: 'Personally managed by Shreya Mukhopadhyay, ensuring every pet is treated with genuine love and attention.',
    icon: Star,
  },
  {
    title: 'Stress-Free Environment',
    description: 'Designed to keep your pets calm and happy, from the waiting area to the grooming table.',
    icon: HeartPulse,
  },
  {
    title: 'Top-Rated in Beliaghata',
    description: 'Proudly maintaining a 5.0 Google rating thanks to our loyal pet parents in East Kolkata.',
    icon: CheckCircle,
  },
];

export const portfolio = [
  {
    id: 1,
    title: 'Golden Retriever Spa Day',
    category: 'Grooming & Spa',
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Shih Tzu Haircut',
    category: 'Styling',
    image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'Kitten First Checkup',
    category: 'Clinic',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    title: 'Poodle Makeover',
    category: 'Grooming',
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Anjali S.',
    role: 'Dog Parent',
    content: 'Shreya is incredible! My Golden Retriever usually hates baths, but the spa treatment here was so calming. Best grooming in Beliaghata hands down.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Rahul M.',
    role: 'Cat Parent',
    content: 'Very professional and clean clinic. Took my kitten for her first vaccination and the entire process was smooth. Highly recommend their services.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Priya D.',
    role: 'Pet Parent',
    content: 'The accessories section has great options. Love the personal touch Shreya adds to everything. You can tell she truly loves animals.',
    rating: 5,
  },
];

export const faqs = [
  {
    question: 'Do I need an appointment for grooming or spa services?',
    answer: 'Yes, we highly recommend booking an appointment in advance via WhatsApp or phone to ensure your pet gets dedicated time without waiting.',
  },
  {
    question: 'What vaccinations do you offer?',
    answer: 'We offer all standard vaccinations including Anti-Rabies, DHLPPi (7-in-1 for dogs), Tricat (for cats), and more. We also provide customized vaccination schedules.',
  },
  {
    question: 'How long does a full grooming session take?',
    answer: 'A standard full grooming session usually takes between 1.5 to 2.5 hours depending on your pet\'s breed, size, and coat condition.',
  },
  {
    question: 'Where are you located exactly?',
    answer: 'We are conveniently located at Dr. S.C. Banerjee Road, near CIT More Bus Stand in Beliaghata, Kolkata - 700010.',
  },
];

export const businessDetails = {
  name: "Shreya's Pet Clinic & Spa",
  address: 'Dr S C Banerjee Road, near CIT More Bus Stand',
  city: 'Beliaghata, Kolkata - 700010',
  phone: '+91 86971 26437',
  email: 'pujamukhopadhyay77@gmail.com',
  hours: 'Mon - Sun: 11:00 AM - 8:00 PM',
};
