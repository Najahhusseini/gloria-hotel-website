"use client";
import { useState } from "react";
import { roomPrices, formatPrice } from "../data/prices";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [prices, setPrices] = useState(roomPrices);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple password protection - change "admin123" to your own password
    if (password === "admin123") {
      setIsAuthenticated(true);
    } else {
      alert("Incorrect password");
    }
  };

  const handlePriceChange = (room: string, value: string) => {
    setPrices({ ...prices, [room]: value });
  };

  const savePrices = () => {
    // This would save to a database in production
    // For now, it shows instructions
    alert("To save prices permanently, contact your web developer to set up a database.\n\nFor now, copy these prices and update them in app/data/prices.ts:\n\n" + JSON.stringify(prices, null, 2));
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white shadow-xl rounded-lg p-8">
          <h1 className="text-2xl font-bold mb-6">Admin Login</h1>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              placeholder="Enter password"
              className="w-full px-4 py-2 border rounded-lg mb-4"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="submit"
              className="w-full bg-amber-600 text-white py-2 rounded-lg hover:bg-amber-700"
            >
              Login
            </button>
          </form>
          <p className="text-sm text-gray-500 mt-4 text-center">
            Default password: admin123 (change this in the code)
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-8">Admin Panel - Manage Room Prices</h1>
      
      <div className="bg-white shadow-xl rounded-lg p-8">
        <h2 className="text-xl font-bold mb-4">Current Room Prices</h2>
        <p className="text-gray-600 mb-6">
          Update the prices below. Prices currently show "Call for price". 
          To set actual prices, replace "Call for price" with numbers (e.g., 150).
        </p>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 items-center">
            <label className="font-semibold">Single Room:</label>
            <input
              type="text"
              value={prices.single}
              onChange={(e) => handlePriceChange("single", e.target.value)}
              className="border rounded px-3 py-2"
              placeholder="e.g., 120 or Call for price"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 items-center">
            <label className="font-semibold">Double Room:</label>
            <input
              type="text"
              value={prices.double}
              onChange={(e) => handlePriceChange("double", e.target.value)}
              className="border rounded px-3 py-2"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 items-center">
            <label className="font-semibold">Twin Room:</label>
            <input
              type="text"
              value={prices.twin}
              onChange={(e) => handlePriceChange("twin", e.target.value)}
              className="border rounded px-3 py-2"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 items-center">
            <label className="font-semibold">Triple Room:</label>
            <input
              type="text"
              value={prices.triple}
              onChange={(e) => handlePriceChange("triple", e.target.value)}
              className="border rounded px-3 py-2"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 items-center">
            <label className="font-semibold">Family Room:</label>
            <input
              type="text"
              value={prices.family}
              onChange={(e) => handlePriceChange("family", e.target.value)}
              className="border rounded px-3 py-2"
            />
          </div>
        </div>
        
        <button
          onClick={savePrices}
          className="mt-6 w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
        >
          Save Price Changes
        </button>
        
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-bold mb-2">How to make prices permanent:</h3>
          <p className="text-sm text-gray-600">
            1. Copy the prices you want<br/>
            2. Open <strong>app/data/prices.ts</strong> in Notepad<br/>
            3. Replace "Call for price" with your actual prices<br/>
            4. Save the file and the website will update
          </p>
        </div>
      </div>
    </div>
  );
}