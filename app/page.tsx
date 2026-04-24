"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function Home() {
  const [email, setEmail] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const rooms = [
    { 
      name: "Classic Chamber", 
      price: "From ₪450", 
      size: "25 m²", 
      bed: "Queen Bed", 
      guests: 2, 
      image: "/images/rooms/single-room.jpg", 
      description: "Elegantly appointed room with city views and modern comforts." 
    },
    { 
      name: "Superior Room", 
      price: "From ₪550", 
      size: "32 m²", 
      bed: "King Bed", 
      guests: 2, 
      image: "/images/rooms/triple-room.jpg", 
      description: "Spacious sanctuary with garden views and premium amenities." 
    },
    { 
      name: "Family Suite", 
      price: "From ₪720", 
      size: "45 m²", 
      bed: "King + Single", 
      guests: 4, 
      image: "/images/rooms/family-room.jpg", 
      description: "Generous suite designed for families seeking comfort and space." 
    },
  ];

  const reviews = [
    { name: "Sára", location: "Hungary", text: "Everything was perfect! The rooms were clean, the breakfast was delicious and plentiful, and the staff were incredibly kind and helpful.", date: "March 2025", avatar: "S", rating: 5 },
    { name: "Iorokerby", location: "Israel", text: "A great hotel right inside the old town. Friendly staff, parking, delicious breakfast, and I won't even mention the location — it's all there, I highly recommend it!", date: "April 2025", avatar: "I", rating: 5 },
    { name: "Guro", location: "Norway", text: "This is a good place to stay. It is inside the Old City and that is important to us. Nice room, lovely breakfast and nice areas to sit and relax.", date: "February 2025", avatar: "G", rating: 5 },
  ];

  const features = [
    { icon: "📶", name: "Free WiFi", description: "High-speed throughout" },
    { icon: "🌿", name: "Garden", description: "Peaceful retreat" },
    { icon: "👨‍👩‍👧‍👦", name: "Family Rooms", description: "Spacious comfort" },
    { icon: "🍳", name: "Buffet Breakfast", description: "Daily served" },
    { icon: "🍷", name: "Inviting Bar", description: "Evening relaxation" },
    { icon: "🗣️", name: "Multilingual Staff", description: "4 languages" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-[#0A1A3A]">
      {/* Hero Section - Top Left Alignment */}
      <div className="relative h-screen w-full overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-cover scale-110 animate-subtle-zoom"
          style={{ animation: 'subtleZoom 25s ease-out infinite' }}
        >
          <source src="/videos/WhatsApp Video 2026-04-09 at 7.48.49 PM.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1A3A]/85 via-[#0A1A3A]/50 to-transparent"></div>
        
        <div className="relative z-10 h-full flex flex-col justify-start items-start px-8 md:px-16 lg:px-24 pt-32 md:pt-40 lg:pt-48 fade-in-left">
          <div className="max-w-2xl">
            <div className="w-16 h-px bg-[#D4AF37] mb-8"></div>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light text-[#D4AF37] mb-4 tracking-[0.15em] uppercase">
              Gloria Hotel
            </h1>
            <p className="text-white/80 text-lg md:text-xl font-light tracking-wide mb-10 max-w-lg">
              Where Timeless Elegance Meets Modern Luxury
            </p>
            <a 
              href="https://neo.cultbooking.com/CPC/?agentcode=58078&hotelcode=82276&token=2JXPZYd9RlfyiLxMApWG0LRi" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative inline-block bg-[#D4AF37] text-[#0A1A3A] px-10 py-3 rounded-sm text-base font-semibold transition-all duration-300 hover:bg-transparent hover:text-[#D4AF37] hover:translate-y-[-3px] shadow-lg overflow-hidden"
            >
              <span className="relative z-10 uppercase tracking-wider text-sm">Book Your Stay</span>
              <div className="absolute inset-0 border border-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
          <div className="w-6 h-10 border border-[#D4AF37]/50 rounded-full flex justify-center">
            <div className="w-0.5 h-2 bg-[#D4AF37]/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Gold Separator */}
      <div className="w-full max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"></div>

      {/* About Section */}
      <div className="py-28 px-6 md:px-12 lg:px-24">
        <div className="max-w-5xl mx-auto fade-up opacity-0 translate-y-10 transition-all duration-800">
          <div className="w-12 h-px bg-[#D4AF37] mb-8"></div>
          <h2 className="font-serif text-3xl md:text-4xl text-[#D4AF37] mb-8 tracking-wide font-light">
            Discover Gloria Hotel in the Heart of Jerusalem
          </h2>
          <div className="space-y-5 text-gray-300 text-base leading-relaxed font-light">
            <p>
              Located in the sacred heart of <span className="text-[#D4AF37] font-medium">Jerusalem's Old City</span>, Gloria Hotel offers a peaceful retreat with a garden, non-smoking rooms, complimentary <span className="text-[#D4AF37] font-medium">WiFi</span>, and an inviting bar — all just steps away from history's most revered landmarks.
            </p>
            <p>
              Step outside our doors and find yourself moments from the <span className="text-[#D4AF37] font-medium">Church of the Holy Sepulchre</span> (just 240 meters away), the sacred path of the <span className="text-[#D4AF37] font-medium">Via Dolorosa</span>, and the majestic <span className="text-[#D4AF37] font-medium">Dome of the Rock</span> (approximately 750 meters from the hotel). The <span className="text-[#D4AF37] font-medium">Western Wall</span> is a short stroll of approximately 600 meters, while the <span className="text-[#D4AF37] font-medium">Tower of David Museum</span> and <span className="text-[#D4AF37] font-medium">Mosque of Omar</span> are virtually at your doorstep — just 100 meters away.
            </p>
            <p>
              Guests enjoy air-conditioned rooms featuring a desk, kettle, refrigerator, safety deposit box, flat-screen TV, and private bathroom with bathtub. All rooms include a wardrobe for added comfort.
            </p>
            <p>
              Each morning begins with a <span className="text-[#D4AF37] font-medium">buffet breakfast</span> served with authentic local flavors. Our multilingual staff — speaking Arabic, Greek, English, and French — are available at reception to ensure a seamless and memorable stay.
            </p>
            <p className="text-gray-400 text-sm pt-2">
              Ben Gurion Airport is conveniently located 50 km from the property.
            </p>
          </div>
        </div>
      </div>

      {/* Gold Separator */}
      <div className="w-full max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"></div>

      {/* Hotel View Section */}
      <div className="py-20 px-6 md:px-12 lg:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="fade-up opacity-0 translate-y-10 transition-all duration-800">
            <div className="relative h-[50vh] md:h-[60vh] w-full rounded-sm overflow-hidden shadow-2xl border border-[#D4AF37]/20">
              <img 
                src="/images/rooms/Gloria_view.jpg" 
                alt="Breathtaking panoramic view of Jerusalem's Old City from Gloria Hotel"
                className="w-full h-full object-cover transition duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A3A]/40 via-transparent to-transparent"></div>
            </div>
            <div className="text-center mt-10 max-w-3xl mx-auto">
              <div className="w-12 h-px bg-[#D4AF37] mx-auto mb-6"></div>
              <h2 className="font-serif text-3xl md:text-4xl text-[#D4AF37] mb-4 tracking-wide font-light">
                A View Like No Other
              </h2>
              <p className="text-gray-300 text-base leading-relaxed">
                From Gloria Hotel, witness the timeless beauty of Jerusalem's Old City — a panorama that has inspired pilgrims, poets, and kings for millennia. The golden light of sunrise illuminates the ancient stone walls, while sunset paints the sky in hues of amber and rose over the sacred skyline.
              </p>
              <p className="text-gray-400 text-sm leading-relaxed mt-4">
                Our privileged position offers unobstructed views of the city's most revered landmarks. Wake up to the sight of the Dome of the Rock shimmering in the morning light, and retire each evening watching the Old City walls glow against the twilight sky.
              </p>
              <div className="flex flex-wrap gap-3 justify-center mt-6">
                <span className="text-[#D4AF37] text-xs border border-[#D4AF37]/30 px-3 py-1 rounded-full">✨ Panoramic Old City Views</span>
                <span className="text-[#D4AF37] text-xs border border-[#D4AF37]/30 px-3 py-1 rounded-full">✨ Dome of the Rock Silhouette</span>
                <span className="text-[#D4AF37] text-xs border border-[#D4AF37]/30 px-3 py-1 rounded-full">✨ Sunset Over Jerusalem</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gold Separator */}
      <div className="w-full max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"></div>

      {/* Features Strip */}
      <div className="py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
            {features.map((feature, i) => (
              <div key={i} className="group fade-up opacity-0 translate-y-10 transition-all duration-800" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="text-3xl mb-3 text-[#D4AF37] group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(212,175,55,0.3)] transition-all duration-300">
                  {feature.icon}
                </div>
                <p className="text-white text-sm font-medium tracking-wide">{feature.name}</p>
                <p className="text-gray-500 text-xs mt-1">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gold Separator */}
      <div className="w-full max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"></div>

      {/* Rooms Section */}
      <div className="py-28 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 fade-up opacity-0 translate-y-10 transition-all duration-800">
            <div className="w-12 h-px bg-[#D4AF37] mx-auto mb-6"></div>
            <h2 className="font-serif text-3xl md:text-4xl text-[#D4AF37] mb-3 tracking-wide font-light">Our Rooms</h2>
            <p className="text-gray-400 text-sm tracking-wider">Comfortable accommodations for every traveler</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room, idx) => (
              <div key={idx} className="group fade-up opacity-0 translate-y-10 transition-all duration-800" style={{ transitionDelay: `${idx * 150}ms` }}>
                <div className="relative h-72 rounded-sm overflow-hidden shadow-lg">
                  <img src={room.image} alt={room.name} className="w-full h-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition duration-500"></div>
                </div>
                <div className="mt-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-serif text-white tracking-wide group-hover:text-[#D4AF37] transition duration-300">{room.name}</h3>
                    <p className="text-[#D4AF37] text-sm font-medium">{room.price}</p>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed mb-3">{room.description}</p>
                  <div className="inline-block w-0 h-px bg-[#D4AF37] group-hover:w-8 transition-all duration-500"></div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12 fade-up opacity-0 translate-y-10 transition-all duration-800 delay-400">
            <Link href="/rooms" className="group relative inline-block bg-transparent border border-[#D4AF37]/50 text-[#D4AF37] px-8 py-2.5 rounded-sm text-sm font-medium transition-all duration-300 hover:bg-[#D4AF37] hover:text-[#0A1A3A] hover:translate-y-[-2px] uppercase tracking-wider">
              View All Rooms
            </Link>
          </div>
        </div>
      </div>

      {/* Gold Separator */}
      <div className="w-full max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"></div>

      {/* Location Section with Google Maps */}
      <div className="py-28 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="fade-up opacity-0 translate-y-10 transition-all duration-800">
              <div className="w-12 h-px bg-[#D4AF37] mb-6"></div>
              <h2 className="font-serif text-3xl md:text-4xl text-[#D4AF37] mb-6 tracking-wide font-light">In the Center of History</h2>
              <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
                <p><span className="text-[#D4AF37] font-medium">600 meters</span> from the <span className="text-[#D4AF37] font-medium">Western Wall</span></p>
                <p><span className="text-[#D4AF37] font-medium">750 meters</span> from the <span className="text-[#D4AF37] font-medium">Dome of the Rock</span></p>
                <p><span className="text-[#D4AF37] font-medium">240 meters</span> from the <span className="text-[#D4AF37] font-medium">Church of the Holy Sepulchre</span></p>
                <p><span className="text-[#D4AF37] font-medium">100 meters</span> from the <span className="text-[#D4AF37] font-medium">Tower of David Museum</span></p>
                <p className="pt-3"><span className="text-[#D4AF37] font-medium">Latin Patriarchate St 33</span>, Jerusalem</p>
              </div>
              <p className="text-gray-400 text-sm mt-6 leading-relaxed">
                Immerse yourself in millennia of history while enjoying modern comforts at Gloria Hotel.
              </p>
            </div>
            <div className="fade-up opacity-0 translate-y-10 transition-all duration-800 delay-200">
              <div className="h-80 w-full rounded-sm overflow-hidden shadow-lg border border-[#D4AF37]/20">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3393.865676985348!2d35.22672091515423!3d31.77896998128824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15032d3f2b8e2e2d%3A0x4e8e5e8e5e8e5e8e!2sLatin%20Patriarchate%20St%2033%2C%20Jerusalem!5e0!3m2!1sen!2sil!4v1700000000000!5m2!1sen!2sil" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }}
                  allowFullScreen 
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Gloria Hotel Location"
                ></iframe>
              </div>
              <p className="text-center text-gray-500 text-xs mt-3">📍 Latin Patriarchate St 33, Jerusalem — Old City</p>
            </div>
          </div>
        </div>
      </div>

      {/* Gold Separator */}
      <div className="w-full max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"></div>

      {/* Reviews Section */}
      <div className="py-28 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 fade-up opacity-0 translate-y-10 transition-all duration-800">
            <div className="w-12 h-px bg-[#D4AF37] mx-auto mb-6"></div>
            <h2 className="font-serif text-3xl md:text-4xl text-[#D4AF37] mb-3 tracking-wide font-light">Guest Experiences</h2>
            <p className="text-gray-400 text-sm tracking-wider">What our visitors say</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review, idx) => (
              <div key={idx} className="bg-[#0D1C3B]/40 p-6 rounded-sm border border-[#D4AF37]/10 hover:border-[#D4AF37]/20 transition-all duration-500 fade-up opacity-0 translate-y-10" style={{ transitionDelay: `${idx * 120}ms` }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] text-sm font-serif">{review.avatar}</div>
                  <div>
                    <h4 className="text-white text-sm font-medium tracking-wide">{review.name}</h4>
                    <p className="text-gray-500 text-xs">{review.location}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (<span key={i} className="text-[#D4AF37] text-xs">★</span>))}
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">"{review.text}"</p>
                <p className="text-gray-600 text-xs mt-3">{review.date}</p>
              </div>
            ))}
          </div>

          {/* Booking Channels - All logos same size */}
          <div className="text-center mt-12 fade-up opacity-0 translate-y-10 transition-all duration-800 delay-400">
            <p className="text-gray-400 text-xs tracking-wider uppercase mb-8">Featured on Leading Platforms</p>
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
              
              <a href="https://www.booking.com/hotel/il/gloria.en-gb.html" target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-3 transition-all duration-300 hover:transform hover:-translate-y-1">
                <img src="/images/logos/booking-com.png" alt="Booking.com" className="h-10 w-auto object-contain opacity-85 group-hover:opacity-100 transition" />
                <span className="text-[#D4AF37]/60 text-[11px] tracking-wide group-hover:text-[#D4AF37] transition">Booking.com</span>
              </a>
              
              <a href="https://www.expedia.com" target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-3 transition-all duration-300 hover:transform hover:-translate-y-1">
                <div className="h-10 w-10 rounded-full bg-[#0066CC]/10 flex items-center justify-center group-hover:bg-[#0066CC]/20 transition">
                  <span className="text-[#D4AF37] text-lg font-serif">E</span>
                </div>
                <span className="text-[#D4AF37]/60 text-[11px] tracking-wide group-hover:text-[#D4AF37] transition">Expedia</span>
              </a>
              
              <a href="https://www.hotels.com" target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-3 transition-all duration-300 hover:transform hover:-translate-y-1">
                <img src="/images/logos/hotels-com.png" alt="Hotels.com" className="h-10 w-auto object-contain opacity-85 group-hover:opacity-100 transition" />
                <span className="text-[#D4AF37]/60 text-[11px] tracking-wide group-hover:text-[#D4AF37] transition">Hotels.com</span>
              </a>
              
              <a href="https://www.agoda.com/gloria-hotel/hotel/jerusalem-il.html" target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-3 transition-all duration-300 hover:transform hover:-translate-y-1">
                <img src="/images/logos/agoda.png" alt="Agoda" className="h-9 w-auto object-contain opacity-85 group-hover:opacity-100 transition" />
                <span className="text-[#D4AF37]/60 text-[11px] tracking-wide group-hover:text-[#D4AF37] transition">Agoda</span>
              </a>
              
              <a href="https://www.trivago.com" target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-3 transition-all duration-300 hover:transform hover:-translate-y-1">
                <img src="/images/logos/trivago.png" alt="Trivago" className="h-10 w-auto object-contain opacity-85 group-hover:opacity-100 transition" />
                <span className="text-[#D4AF37]/60 text-[11px] tracking-wide group-hover:text-[#D4AF37] transition">Trivago</span>
              </a>
              
              <a href="https://www.tripadvisor.com/Hotel_Review-g293983-d12345678-Reviews-Gloria_Hotel-Jerusalem_Jerusalem_District.html" target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-3 transition-all duration-300 hover:transform hover:-translate-y-1">
                <img src="/images/logos/tripadvisor.png" alt="TripAdvisor" className="h-10 w-auto object-contain opacity-85 group-hover:opacity-100 transition" />
                <span className="text-[#D4AF37]/60 text-[11px] tracking-wide group-hover:text-[#D4AF37] transition">TripAdvisor</span>
              </a>
              
            </div>
            <p className="text-gray-500 text-xs mt-8">Click any logo to book directly — best rates guaranteed</p>
          </div>
        </div>
      </div>

      {/* Gold Separator */}
      <div className="w-full max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"></div>

      {/* Newsletter Section */}
      <div className="py-28 px-6 md:px-12 lg:px-24 text-center">
        <div className="max-w-2xl mx-auto fade-up opacity-0 translate-y-10 transition-all duration-800">
          <div className="w-12 h-px bg-[#D4AF37] mx-auto mb-8"></div>
          <h2 className="font-serif text-3xl md:text-4xl text-[#D4AF37] mb-4 tracking-wide font-light">Exclusive Offers</h2>
          <p className="text-gray-400 text-sm tracking-wider mb-8">Subscribe for special rates and Jerusalem travel inspiration</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input 
              type="email" 
              placeholder="Your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-5 py-3 bg-[#0D1C3B] border border-[#D4AF37]/20 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-all duration-300 text-sm"
            />
            <button className="group relative bg-[#D4AF37] text-[#0A1A3A] px-8 py-3 rounded-sm text-sm font-medium transition-all duration-300 hover:bg-transparent hover:text-[#D4AF37] hover:translate-y-[-2px] uppercase tracking-wider overflow-hidden">
              <span className="relative z-10">Subscribe</span>
              <div className="absolute inset-0 border border-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Gold Separator */}
      <div className="w-full max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"></div>

      {/* Footer */}
      <footer className="bg-[#040C1A] py-16 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-10">
            <div>
              <h3 className="font-serif text-xl text-[#D4AF37] mb-4 tracking-wide">Gloria Hotel</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Authentic hospitality in the heart of Jerusalem's Old City</p>
            </div>
            <div>
              <h4 className="text-white text-sm font-medium mb-4 tracking-wide">Contact</h4>
              <ul className="space-y-2 text-gray-500 text-sm">
                <li>📞 (+972) 2 6282431</li>
                <li>✉️ gloriahl@netvision.net.il</li>
                <li>📍 Latin Patriarchate St 33, Jerusalem</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white text-sm font-medium mb-4 tracking-wide">Languages</h4>
              <ul className="space-y-2 text-gray-500 text-sm">
                <li>Arabic • Greek • English • French</li>
              </ul>
              <h4 className="text-white text-sm font-medium mb-4 mt-6 tracking-wide">Airport</h4>
              <p className="text-gray-500 text-sm">Ben Gurion Airport — 50 km</p>
            </div>
            <div>
              <h4 className="text-white text-sm font-medium mb-4 tracking-wide">Follow Us</h4>
              <div className="flex space-x-4">
                <span className="text-gray-500 hover:text-[#D4AF37] transition cursor-pointer text-sm">FB</span>
                <span className="text-gray-500 hover:text-[#D4AF37] transition cursor-pointer text-sm">IG</span>
              </div>
            </div>
          </div>
          <div className="border-t border-[#D4AF37]/10 mt-12 pt-8 text-center text-gray-600 text-xs tracking-wider">
            <p>&copy; 2025 Gloria Hotel. All rights reserved. A refined hospitality experience in Jerusalem.</p>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes subtleZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.08); }
        }
        @keyframes slideInLeft {
          0% { opacity: 0; transform: translateX(-30px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        .animate-subtle-zoom {
          animation: subtleZoom 25s ease-out infinite;
        }
        .fade-in-left {
          animation: slideInLeft 0.8s ease-out forwards;
        }
        .animate-bounce {
          animation: bounce 2s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0) translateX(-50%); }
          50% { transform: translateY(8px) translateX(-50%); }
        }
      `}</style>
    </div>
  );
}