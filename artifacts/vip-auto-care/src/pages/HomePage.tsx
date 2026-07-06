import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Star, MapPin, Clock, CheckCircle2, ChevronRight, Menu, X, Car, Droplets, Shield, Award, Instagram, Facebook } from 'lucide-react';

// Brand Assets
import logoImg from '@assets/370072632_122111835296006660_8420904967322855527_n_1783369266816.jpg';
import shopImg from '@assets/485011143_3864150253829728_6759147202360986384_n_1783369321430.jpg';
import heroImg from '@assets/485011143_3864150253829728_6759147202360986384_n_1783372127512.jpg';
import extImg from '@assets/generated_images/service-exterior.jpg';
import intImg from '@assets/generated_images/service-interior.jpg';

// Gallery Photos — real customer work
import gallery1  from '@assets/image_1783371584503.png';
import gallery2  from '@assets/image_1783371611993.png';
import gallery3  from '@assets/image_1783371640796.png';
import gallery4  from '@assets/image_1783371661033.png';
import gallery5  from '@assets/image_1783371727657.png';
import gallery6  from '@assets/image_1783371767699.png';
import gallery7  from '@assets/image_1783371819138.png';
import gallery8  from '@assets/image_1783372401651.png';
import gallery9  from '@assets/image_1783372479702.png';
import gallery10 from '@assets/image_1783372507431.png';
import gallery11 from '@assets/image_1783372544210.png';

const galleryPhotos = [
  { src: gallery1,  alt: 'Vehicle detail at V.I.P Auto Care Wilmington' },
  { src: gallery8,  alt: 'Vehicle detail at V.I.P Auto Care Wilmington' },
  { src: gallery9,  alt: 'Vehicle detail at V.I.P Auto Care Wilmington' },
  { src: gallery10, alt: 'Vehicle detail at V.I.P Auto Care Wilmington' },
  { src: gallery5,  alt: 'Vehicle detail at V.I.P Auto Care Wilmington' },
  { src: gallery11, alt: 'Vehicle detail at V.I.P Auto Care Wilmington' },
  { src: gallery2,  alt: 'Vehicle detail at V.I.P Auto Care Wilmington' },
  { src: gallery3,  alt: 'Vehicle detail at V.I.P Auto Care Wilmington' },
  { src: gallery4,  alt: 'Vehicle detail at V.I.P Auto Care Wilmington' },
  { src: gallery6,  alt: 'Vehicle detail at V.I.P Auto Care Wilmington' },
  { src: gallery7,  alt: 'Vehicle detail at V.I.P Auto Care Wilmington' },
];

const INSTAGRAM_URL = 'https://www.instagram.com/vip.auto.care/';
const FACEBOOK_URL  = 'https://www.facebook.com/p/VIP-Auto-Care-61550199819080/';

// SEO Component
function SEO() {
  useEffect(() => {
    document.title = "V.I.P Auto Care | Premium Car Wash & Auto Detailing in Wilmington, NC";
    
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', '4.9-star rated premium auto detailing, hand wash, and full detail services in Wilmington, NC. Fair prices, friendly staff, open 7 days. Call (910) 405-8523.');

    const scriptId = 'vip-auto-care-ld';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.innerHTML = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "AutoBodyShop",
        "name": "V.I.P Auto Care",
        "image": window.location.origin + logoImg,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "6402 Market St",
          "addressLocality": "Wilmington",
          "addressRegion": "NC",
          "postalCode": "28405"
        },
        "telephone": "+1-910-405-8523",
        "openingHours": "Mo-Sa 10:00-19:00, Su 12:00-17:00",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "137"
        }
      });
      document.head.appendChild(script);
    }
    
    return () => {
      const script = document.getElementById(scriptId);
      if (script) document.head.removeChild(script);
    };
  }, []);
  return null;
}

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden selection:bg-primary selection:text-white">
      <SEO />

      {/* STICKY HEADER */}
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-white/5 ${
          isScrolled ? 'bg-black/90 backdrop-blur-lg py-3' : 'bg-gradient-to-b from-black/80 to-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative h-10 w-auto md:h-12 overflow-hidden rounded">
              <img src={logoImg} alt="V.I.P Auto Care Logo" className="h-full w-auto object-contain" />
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#services" className="text-sm font-medium text-white/80 hover:text-white hover:text-shadow-sm transition-all uppercase tracking-wider">Services</a>
            <a href="#gallery" className="text-sm font-medium text-white/80 hover:text-white hover:text-shadow-sm transition-all uppercase tracking-wider">Gallery</a>
            <a href="#reviews" className="text-sm font-medium text-white/80 hover:text-white hover:text-shadow-sm transition-all uppercase tracking-wider">Reviews</a>
            <a href="#about" className="text-sm font-medium text-white/80 hover:text-white hover:text-shadow-sm transition-all uppercase tracking-wider">Location & Hours</a>
          </nav>

          {/* CTA Right */}
          <div className="hidden lg:flex items-center gap-3">
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram" className="text-white/60 hover:text-white transition-colors p-2">
              <Instagram className="w-5 h-5" />
            </a>
            <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" aria-label="Facebook" className="text-white/60 hover:text-white transition-colors p-2">
              <Facebook className="w-5 h-5" />
            </a>
            <a 
              href="tel:9104058523" 
              className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded font-bold transition-transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(204,31,31,0.3)]"
            >
              <Phone className="w-4 h-4" />
              <span>(910) 405-8523</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl pt-24 pb-6 px-6 flex flex-col justify-between lg:hidden"
          >
            <nav className="flex flex-col gap-6 mt-8">
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold uppercase tracking-wide border-b border-white/10 pb-4">Services</a>
              <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold uppercase tracking-wide border-b border-white/10 pb-4">Gallery</a>
              <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold uppercase tracking-wide border-b border-white/10 pb-4">Reviews</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold uppercase tracking-wide border-b border-white/10 pb-4">Location & Hours</a>
            </nav>
            <div className="mb-10">
              <p className="text-sm text-white/50 mb-4 uppercase tracking-widest">Call for an appointment</p>
              <a 
                href="tel:9104058523" 
                className="flex items-center justify-center gap-3 bg-primary text-white w-full py-4 rounded font-bold text-lg mb-4"
              >
                <Phone className="w-5 h-5" />
                <span>(910) 405-8523</span>
              </a>
              <div className="flex justify-center gap-6">
                <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors font-medium">
                  <Instagram className="w-5 h-5" /> Instagram
                </a>
                <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" aria-label="Facebook" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors font-medium">
                  <Facebook className="w-5 h-5" /> Facebook
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden">
        {/* Background Image & Overlays */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImg} 
            alt="Luxury car detailing" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-background"></div>
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 mb-6">
              <div className="flex text-primary">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-sm font-medium text-white/90">
                <strong className="text-white">4.9/5</strong> from 137 Google Reviews
              </span>
            </motion.div>

            <motion.h1 
              variants={fadeInUp}
              className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-white leading-[0.9] mb-6 text-shadow-md"
            >
              Premium <br/>
              <span className="text-primary">Auto Detailing</span><br/>
              In Wilmington, NC
            </motion.h1>

            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-white/80 max-w-xl mb-10 font-light leading-relaxed"
            >
              The VIP treatment your vehicle deserves. Fair pricing, friendly staff, and the most meticulous detailing results in town. We do what the big franchises can't.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <a 
                href="tel:9104058523" 
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded font-bold text-lg transition-all hover:shadow-[0_0_30px_rgba(204,31,31,0.4)] hover:-translate-y-1"
              >
                <Phone className="w-5 h-5" />
                Book Your VIP Detail
              </a>
              <a 
                href="#services" 
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded font-bold text-lg border border-white/10 transition-all hover:-translate-y-1"
              >
                View Our Services
                <ChevronRight className="w-5 h-5" />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* REVIEWS STRIP */}
      <section id="reviews" className="py-20 relative bg-background border-b border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-2">Real Local <span className="text-primary">Trust</span></h2>
              <p className="text-white/60">Don't just take our word for it. See what Wilmington is saying.</p>
            </div>
            <div className="flex items-center gap-3 bg-card px-6 py-3 rounded border border-white/5">
              <span className="text-4xl font-black">4.9</span>
              <div className="flex flex-col">
                <div className="flex text-primary">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <span className="text-xs text-white/50 uppercase tracking-wider font-bold">137 Google Reviews</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Jake Earle", text: "Great service, friendly staff, and fair pricing!" },
              { name: "Elizabeth Jackson", text: "No wait - and best prices in town!" },
              { name: "Courtney Sutton", text: "Enjoyed the upgraded waiting area!" }
            ].map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-card border border-white/5 p-8 rounded relative overflow-hidden group hover:border-primary/50 transition-colors"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex text-primary mb-4">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-lg font-medium text-white mb-6 leading-snug">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-white/80">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-sm uppercase tracking-wide">{review.name}</p>
                    <p className="text-xs text-white/50">Verified Customer</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">Our <span className="text-primary">Services</span></h2>
            <p className="text-lg text-white/60">From quick hand washes to complete paint correction, we offer comprehensive care for every vehicle type.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Service Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-white/5 rounded overflow-hidden flex flex-col group"
            >
              <div className="h-64 relative overflow-hidden">
                <img src={extImg} alt="Exterior Detailing" loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent"></div>
                <div className="absolute bottom-4 left-6 flex items-center gap-3">
                  <div className="bg-primary p-2 rounded">
                    <Droplets className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold uppercase tracking-tight">Exterior & Paint</h3>
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <ul className="space-y-4 mb-8 flex-grow">
                  {['Hand Wash & Dry', 'Car Waxing', 'Clay Bar Treatment', 'Polishing', 'Buff & Wax', 'Scratch Removal', 'Paint Correction'].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-white/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Service Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-white/5 rounded overflow-hidden flex flex-col group"
            >
              <div className="h-64 relative overflow-hidden">
                <img src={intImg} alt="Interior Detailing" loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent"></div>
                <div className="absolute bottom-4 left-6 flex items-center gap-3">
                  <div className="bg-primary p-2 rounded">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold uppercase tracking-tight">Interior & Detail</h3>
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <ul className="space-y-4 mb-8 flex-grow">
                  {['Auto Interior Vacuuming', 'Headlight Restoration Service', 'Wiper Blades Replacement', 'Deep Stain Removal', 'Leather Conditioning'].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-white/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Service Card 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-card border border-white/5 rounded overflow-hidden flex flex-col group"
            >
              <div className="h-64 relative overflow-hidden bg-secondary flex items-center justify-center">
                <div className="absolute inset-0 bg-black/40 z-10"></div>
                {/* Fallback abstract pattern if no image */}
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
                <div className="relative z-20 flex flex-col items-center justify-center p-6 text-center">
                  <Car className="w-16 h-16 text-primary mb-4 opacity-80 group-hover:opacity-100 transition-opacity group-hover:scale-110 duration-500" />
                </div>
                <div className="absolute bottom-4 left-6 flex items-center gap-3 z-20">
                  <div className="bg-primary p-2 rounded">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold uppercase tracking-tight">Specialty Vehicles</h3>
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col bg-card">
                <p className="text-white/60 mb-6 italic">We don't just do cars. Bring in your heavy duty or recreational vehicles for the VIP treatment.</p>
                <ul className="space-y-4 mb-8 flex-grow">
                  {['Boats & Watercraft', 'RVs & Motorhomes', 'Commercial Vehicles', 'Fleet Washing', 'Motorcycles'].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-white/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section id="gallery" className="py-24 bg-black border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-3">
                Our <span className="text-primary">Work</span>
              </h2>
              <p className="text-lg text-white/60 max-w-xl">
                Real cars, real results. Every vehicle gets the VIP treatment — from daily drivers to show cars.
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-primary text-white/70 hover:text-white px-5 py-3 rounded font-bold text-sm uppercase tracking-wider transition-all hover:-translate-y-0.5"
              >
                <Instagram className="w-4 h-4" />
                Follow on Instagram
              </a>
            </div>
          </div>

          {/* Uniform photo grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {galleryPhotos.map((photo, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="relative aspect-square overflow-hidden rounded group cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-white/50 hover:text-primary transition-colors text-sm font-bold uppercase tracking-widest"
            >
              <Instagram className="w-4 h-4" />
              See more on Instagram @vip.auto.care
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT / LOCATION SECTION */}
      <section id="about" className="py-24 bg-black relative border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-[4/3] rounded overflow-hidden border border-white/10 shadow-2xl">
                <img src={shopImg} alt="V.I.P Auto Care Shop Exterior in Wilmington NC" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <img src={logoImg} alt="VIP Logo" className="h-8 w-auto mb-2 opacity-90" />
                  <p className="text-white/80 font-medium">A Wilmington Institution</p>
                </div>
              </div>
              
              {/* Decorative accent */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/20 blur-3xl -z-10 rounded-full"></div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6 leading-tight">
                More Than Just <br/><span className="text-primary">A Car Wash</span>
              </h2>
              
              <div className="space-y-6 text-lg text-white/70 mb-10">
                <p>
                  V.I.P Auto Care isn't a cold corporate chain or a greasy garage. We are a locally trusted, premium detailing destination that treats every vehicle—and every customer—like a VIP.
                </p>
                <p>
                  Our customers enjoy an <strong>upgraded waiting area</strong>, the <strong>best prices in town</strong>, and the peace of mind that comes from knowing their prized possessions are in expert hands.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-card p-6 rounded border border-white/5 flex flex-col gap-4">
                  <div className="flex items-center gap-3 text-primary">
                    <MapPin className="w-6 h-6" />
                    <h4 className="font-bold text-white uppercase tracking-wide">Location</h4>
                  </div>
                  <p className="text-white/80 leading-relaxed">
                    6402 Market St<br/>
                    Wilmington, NC 28405
                  </p>
                  <a href="https://maps.google.com/?q=6402+Market+St,+Wilmington,+NC+28405" target="_blank" rel="noreferrer" className="text-sm font-bold text-primary hover:text-white transition-colors uppercase tracking-wider mt-auto inline-flex items-center gap-1">
                    Get Directions <ChevronRight className="w-4 h-4" />
                  </a>
                </div>

                <div className="bg-card p-6 rounded border border-white/5 flex flex-col gap-4">
                  <div className="flex items-center gap-3 text-primary">
                    <Clock className="w-6 h-6" />
                    <h4 className="font-bold text-white uppercase tracking-wide">Hours</h4>
                  </div>
                  <ul className="text-white/80 space-y-2">
                    <li className="flex justify-between border-b border-white/5 pb-2">
                      <span>Mon - Sat</span>
                      <span className="font-medium text-white">10AM - 7PM</span>
                    </li>
                    <li className="flex justify-between pt-1">
                      <span>Sunday</span>
                      <span className="font-medium text-white">12PM - 5PM</span>
                    </li>
                  </ul>
                </div>
              </div>

            </motion.div>

          </div>
        </div>
      </section>

      {/* BOTTOM CTA BAND */}
      <section className="relative py-24 bg-primary overflow-hidden">
        {/* Dynamic background texture */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white mb-6"
          >
            Ready for the VIP Treatment?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium"
          >
            Skip the wait and secure your spot. Call us directly to book your detail or ask about our packages.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <a 
              href="tel:9104058523" 
              className="inline-flex items-center justify-center gap-3 bg-black hover:bg-black/80 text-white px-10 py-5 rounded font-black text-2xl md:text-3xl transition-all hover:scale-105 active:scale-95 shadow-2xl"
            >
              <Phone className="w-8 h-8 text-primary" />
              (910) 405-8523
            </a>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black py-12 border-t border-white/10 text-center md:text-left">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 border-b border-white/10 pb-8">
            <div className="md:col-span-2">
              <img src={logoImg} alt="V.I.P Auto Care" className="h-10 w-auto mb-6 mx-auto md:mx-0 opacity-80 hover:opacity-100 transition-opacity" />
              <p className="text-white/50 max-w-sm mx-auto md:mx-0">
                Premium auto detailing and car wash services in Wilmington, NC. We treat every vehicle like a VIP.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-white uppercase tracking-wider mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#services" className="text-white/50 hover:text-primary transition-colors">Services</a></li>
                <li><a href="#gallery" className="text-white/50 hover:text-primary transition-colors">Gallery</a></li>
                <li><a href="#reviews" className="text-white/50 hover:text-primary transition-colors">Reviews</a></li>
                <li><a href="#about" className="text-white/50 hover:text-primary transition-colors">Location & Hours</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white uppercase tracking-wider mb-4">Contact</h4>
              <ul className="space-y-2 text-white/50">
                <li className="hover:text-white transition-colors"><a href="tel:9104058523">(910) 405-8523</a></li>
                <li>6402 Market St</li>
                <li>Wilmington, NC 28405</li>
              </ul>
              <div className="flex items-center gap-4 mt-6">
                <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram" className="text-white/40 hover:text-primary transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" aria-label="Facebook" className="text-white/40 hover:text-primary transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
            <p>&copy; {new Date().getFullYear()} V.I.P Auto Care. All rights reserved.</p>
            <p className="mt-2 md:mt-0">Designed for VIPs.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
