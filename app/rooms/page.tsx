"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function RoomsPage() {
  const [imageErrors, setImageErrors] = useState<{ [key: string]: boolean }>({});

  const rooms = [
    {
      id: 1,
      name: "Classic Chamber",
      occupancy: "Single",
      size: "17 m²",
      bed: "1 Single Bed",
      guests: 1,
      description: "Perfect for solo travelers, featuring comfortable bedding and city views.",
      image: "/images/rooms/single-room.jpg",
    },
    {
      id: 2,
      name: "Classic Chamber",
      occupancy: "Double",
      size: "20 m²",
      bed: "1 Double Bed",
      guests: 2,
      description: "Ideal for couples, with a cozy atmosphere and modern amenities.",
      image: "/images/rooms/double-room.jpg",
    },
    {
      id: 3,
      name: "Classic Chamber",
      occupancy: "Twin",
      size: "20 m²",
      bed: "2 Twin Beds",
      guests: 2,
      description: "Perfect for friends or colleagues traveling together.",
      image: "/images/rooms/twin-room.jpg",
    },
    {
      id: 4,
      name: "Superior Room",
      occupancy: "Triple",
      size: "20 m²",
      bed: "1 Double Bed, 1 Single Bed",
      guests: 3,
      description: "Spacious room ideal for small groups or families.",
      image: "/images/rooms/triple-room.jpg",
    },
    {
      id: 5,
      name: "Superior Room",
      occupancy: "Family",
      size: "20 m²",
      bed: "1 Double Bed + 2 Single Beds",
      guests: 4,
      description: "Large room designed for families, with extra space and comfort.",
      image: "/images/rooms/family-room.jpg",
    },
  ];

  const handleImageError = (roomId: number) => {
    setImageErrors((prev) => ({ ...prev, [roomId]: true }));
  };

  return (
    <div className="bg-[#0A1A3A] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="font-serif text-4xl md:text-5xl text-center text-[#D4AF37] mb-4 tracking-wide font-light">
          Our Chambers
        </h1>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          Choose from our selection of comfortable chambers, each designed to make your stay in Jerusalem memorable
        </p>
        <div className="space-y-12">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="bg-[#0D1C3B]/40 rounded-sm overflow-hidden border border-[#D4AF37]/10 hover:border-[#D4AF37]/20 transition-all duration-500 flex flex-col md:flex-row"
            >
              <div className="md:w-1/3 h-64 relative bg-gradient-to-br from-[#D4AF37]/20 to-[#0A1A3A] flex items-center justify-center">
                {!imageErrors[room.id] ? (
                  <img
                    src={room.image}
                    alt={`${room.name} - ${room.occupancy} occupancy`}
                    className="w-full h-full object-cover"
                    onError={() => handleImageError(room.id)}
                  />
                ) : (
                  <div className="text-center">
                    <span className="text-6xl opacity-30 block">🏨</span>
                    <span className="text-white/50 text-sm mt-2 block">{room.name}</span>
                  </div>
                )}
              </div>
              <div className="flex-1 p-6 md:p-8">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                  <div>
                    <h2 className="text-2xl font-serif text-white tracking-wide">
                      {room.name}{" "}
                      <span className="text-[#D4AF37] text-lg font-light">({room.occupancy})</span>
                    </h2>
                    <div className="flex flex-wrap gap-4 mt-2 text-gray-400 text-sm">
                      <span>📏 Size: {room.size}</span>
                      <span>🛏️ {room.bed}</span>
                      <span>👥 Max Guests: {room.guests}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[#D4AF37] text-xl font-semibold">Call for price</p>
                    <p className="text-gray-500 text-sm">/night</p>
                    <p className="text-gray-500 text-xs mt-1">Contact us for current rates</p>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">{room.description}</p>
                <a
                  href="https://neo.cultbooking.com/CPC/?agentcode=58078&hotelcode=82276&token=2JXPZYd9RlfyiLxMApWG0LRi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A1A3A] px-6 py-2 rounded-full text-sm font-medium transition-all duration-300"
                >
                  Inquire Now
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-6 bg-[#0D1C3B]/60 rounded-sm text-center border border-[#D4AF37]/10">
          <h3 className="text-xl font-serif text-[#D4AF37] mb-2">Need a different arrangement?</h3>
          <p className="text-gray-400">
            Contact us directly at <span className="text-[#D4AF37]">(+972) 2 6282431</span> for special requests or group
            bookings
          </p>
        </div>
      </div>
    </div>
  );
}