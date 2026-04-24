"use client";
import { useState } from "react";

export default function BookingPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: "2",
    roomType: "standard",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  // Calculate total price (example)
  const roomPrices: {[key: string]: number} = {
    standard: 150,
    deluxe: 250,
    suite: 400,
    family: 350
  };
  
  const checkInDate = new Date(formData.checkIn);
  const checkOutDate = new Date(formData.checkOut);
  const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 3600 * 24));
  const roomPrice = roomPrices[formData.roomType];
  const total = nights * roomPrice;
  
  const bookingDetails = {
    ...formData,
    nights: nights,
    total: total,
    hotelName: "Hotel Gloria"
  };
  
  // For now, show a detailed confirmation
  alert(`Booking Request Received!\n\nGuest: ${formData.name}\nDates: ${formData.checkIn} to ${formData.checkOut}\nNights: ${nights}\nRoom: ${formData.roomType}\nTotal: $${total}\n\nWe will contact you within 24 hours to confirm.`);
  
  console.log("Booking details:", bookingDetails);
  
  // TODO: Add email sending here (we'll set this up next)
};

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-8">Book Your Stay</h1>
      <div className="bg-white shadow-xl rounded-lg p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Full Name *</label>
              <input
                type="text"
                name="name"
                required
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email *</label>
              <input
                type="email"
                name="email"
                required
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Phone *</label>
              <input
                type="tel"
                name="phone"
                required
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Room Type</label>
              <select
                name="roomType"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500"
                value={formData.roomType}
                onChange={handleChange}
              >
                <option value="standard">Standard Room - $150/night</option>
                <option value="deluxe">Deluxe Room - $250/night</option>
                <option value="suite">Executive Suite - $400/night</option>
                <option value="family">Family Suite - $350/night</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Check-in Date</label>
              <input
                type="date"
                name="checkIn"
                required
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500"
                value={formData.checkIn}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Check-out Date</label>
              <input
                type="date"
                name="checkOut"
                required
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500"
                value={formData.checkOut}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Number of Guests</label>
              <input
                type="number"
                name="guests"
                min="1"
                max="10"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500"
                value={formData.guests}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <button
            type="submit"
            className="w-full bg-amber-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-amber-700 transition"
          >
            Submit Booking Request
          </button>
        </form>
        
        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-gray-600 text-center">
            A confirmation will be sent to your email within 24 hours. For immediate assistance, call us at (+972) 2 6282431
          </p>
        </div>
      </div>
    </div>
  );
}