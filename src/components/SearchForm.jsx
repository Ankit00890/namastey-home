import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const SearchForm = () => {
  const [activeTab, setActiveTab] = useState('Hotel');
  const [location, setLocation] = useState('');
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [showGuests, setShowGuests] = useState(false);
  const guestDropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (guestDropdownRef.current && !guestDropdownRef.current.contains(event.target)) {
        setShowGuests(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = () => {
    const message = `Hello Namastey Homes,\nI am looking for a ${activeTab}.\n\n*Details:*\nLocation: ${location || 'Not specified'}\nGuests: ${adults} Adults, ${children} Children\nRooms: ${rooms}\nCheck-in: ${checkIn || 'Not specified'}\nCheck-out: ${checkOut || 'Not specified'}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/918383040328?text=${encodedMessage}`, '_blank');
  };

  const tabs = ['Hotel', 'Room', 'Apartment', 'Car'];

  return (
    <section className="py-16 bg-white relative z-20 mt-[-40px]">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Top Part: Enquire Form & Text */}
        <div className="flex flex-col lg:flex-row gap-12 items-center mb-20 bg-zinc-50 rounded-3xl p-8 md:p-12 border border-zinc-100 shadow-sm">
          {/* Header text */}
          <div className="flex-1">
            <motion.h3 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-yellow-500 font-bold tracking-wide text-sm md:text-base uppercase mb-3"
            >
              A Home Away From Home
            </motion.h3>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-bold text-red-600 leading-tight"
            >
              Namastey Homes Vacation<br />Home Rentals
            </motion.h2>
          </div>

          {/* Enquire Form */}
          <div className="flex-1 w-full lg:w-auto">
            <h3 className="text-2xl font-bold text-zinc-900 mb-6">Enquire Now</h3>
            <form className="flex flex-col gap-4">
              <div className="flex flex-col md:flex-row gap-4">
                <input 
                  type="text" 
                  placeholder="Name" 
                  className="flex-1 px-5 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all text-sm font-medium text-zinc-900 placeholder-zinc-400"
                />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="flex-1 px-5 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all text-sm font-medium text-zinc-900 placeholder-zinc-400"
                />
              </div>
              <input 
                type="tel" 
                placeholder="Phone Number" 
                className="w-full px-5 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all text-sm font-medium text-zinc-900 placeholder-zinc-400"
              />
              <div className="flex justify-end items-center gap-4 mt-2">
                <span className="text-sm font-medium text-zinc-600">15 + 11 = </span>
                <input 
                  type="text" 
                  className="w-16 px-4 py-2 bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/50 text-center font-bold text-zinc-900"
                />
                <button 
                  type="submit"
                  className="px-8 py-3 border-2 border-zinc-900 text-zinc-900 font-bold rounded-xl hover:bg-zinc-900 hover:text-white transition-colors"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Part: Horizontal Search Bar */}
        <div className="max-w-5xl mx-auto">
          {/* Tabs */}
          <div className="flex gap-2 mb-4">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-t-xl font-bold text-sm transition-colors ${
                  activeTab === tab 
                  ? 'bg-red-600 text-white' 
                  : 'bg-[#132B85] text-white hover:bg-[#1f3ca6]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search Inputs Row */}
          <div className="flex flex-col md:flex-row shadow-[0_15px_40px_rgb(0,0,0,0.08)] rounded-xl rounded-tl-none bg-white border border-zinc-100 relative">
            
            {/* Location Input */}
            <div className="flex-1 flex items-center px-6 py-4 border-b md:border-b-0 md:border-r border-zinc-200 group focus-within:bg-zinc-50 transition-colors">
              <svg className="w-5 h-5 text-zinc-400 group-focus-within:text-red-500 mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input 
                type="text" 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter Location" 
                className="w-full bg-transparent focus:outline-none text-sm font-medium text-zinc-800 placeholder-zinc-400"
              />
            </div>

            {/* Guests Input */}
            <div className="relative flex-1" ref={guestDropdownRef}>
              <div 
                onClick={() => setShowGuests(!showGuests)}
                className="h-full flex items-center px-6 py-4 border-b md:border-b-0 md:border-r border-zinc-200 cursor-pointer hover:bg-zinc-50 transition-colors"
              >
                <svg className="w-5 h-5 text-zinc-400 mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold text-zinc-400 leading-none mb-1 mt-0.5">Guests & Rooms</span>
                  <span className="text-sm font-medium text-zinc-800 whitespace-nowrap overflow-hidden text-ellipsis">
                    {adults} Adults <span className="text-zinc-300 mx-1">•</span> {children} Children <span className="text-zinc-300 mx-1">•</span> {rooms} Room
                  </span>
                </div>
              </div>
              
              {showGuests && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-[#f8faff] rounded-xl shadow-xl border border-zinc-100 p-5 z-[60]">
                  {/* Adults */}
                  <div className="flex justify-between items-center mb-5">
                    <div>
                      <h4 className="font-normal text-zinc-900 text-[15px]">Adults</h4>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={(e) => { e.stopPropagation(); setAdults(Math.max(1, adults - 1)); }} className="w-8 h-8 rounded-full border border-[#1e3a8a] bg-white flex items-center justify-center text-[#1e3a8a] text-lg leading-none hover:bg-blue-50 transition-colors">-</button>
                      <span className="w-4 text-center text-[15px] font-normal text-zinc-900">{adults}</span>
                      <button onClick={(e) => { e.stopPropagation(); setAdults(adults + 1); }} className="w-8 h-8 rounded-full border border-[#1e3a8a] bg-white flex items-center justify-center text-[#1e3a8a] text-lg leading-none hover:bg-blue-50 transition-colors">+</button>
                    </div>
                  </div>
                  {/* Children */}
                  <div className="flex justify-between items-center mb-5">
                    <div>
                      <h4 className="font-normal text-zinc-900 text-[15px]">Children</h4>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={(e) => { e.stopPropagation(); setChildren(Math.max(0, children - 1)); }} className="w-8 h-8 rounded-full border border-[#1e3a8a] bg-white flex items-center justify-center text-[#1e3a8a] text-lg leading-none hover:bg-blue-50 transition-colors">-</button>
                      <span className="w-4 text-center text-[15px] font-normal text-zinc-900">{children}</span>
                      <button onClick={(e) => { e.stopPropagation(); setChildren(children + 1); }} className="w-8 h-8 rounded-full border border-[#1e3a8a] bg-white flex items-center justify-center text-[#1e3a8a] text-lg leading-none hover:bg-blue-50 transition-colors">+</button>
                    </div>
                  </div>
                  {/* Rooms */}
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-normal text-zinc-900 text-[15px]">Rooms</h4>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={(e) => { e.stopPropagation(); setRooms(Math.max(1, rooms - 1)); }} className="w-8 h-8 rounded-full border border-[#1e3a8a] bg-white flex items-center justify-center text-[#1e3a8a] text-lg leading-none hover:bg-blue-50 transition-colors">-</button>
                      <span className="w-4 text-center text-[15px] font-normal text-zinc-900">{rooms}</span>
                      <button onClick={(e) => { e.stopPropagation(); setRooms(rooms + 1); }} className="w-8 h-8 rounded-full border border-[#1e3a8a] bg-white flex items-center justify-center text-[#1e3a8a] text-lg leading-none hover:bg-blue-50 transition-colors">+</button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Date Input */}
            <div className="flex-[0.8] flex items-center gap-2 px-6 py-4 border-b md:border-b-0 border-zinc-200">
              <svg className="w-5 h-5 text-zinc-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <div className="flex w-full items-center">
                <div className="flex flex-col flex-1 relative w-full h-full justify-center">
                  <span className="text-[10px] uppercase font-bold text-zinc-400 leading-none mb-1">Check-in</span>
                  <input 
                    type="date" 
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    onClick={(e) => {
                      try {
                        e.target.showPicker();
                      } catch (err) {
                        // Ignore for unsupported browsers
                      }
                    }}
                    className="opacity-0 absolute inset-0 w-full h-full z-10 cursor-pointer"
                    title="Check-in"
                  />
                  <span className="text-sm font-medium text-zinc-800 pt-0.5 whitespace-nowrap overflow-hidden text-ellipsis">
                    {checkIn ? checkIn.split('-').reverse().join('/') : 'Add dates'}
                  </span>
                </div>
                <span className="text-zinc-300 mx-2">-</span>
                <div className="flex flex-col flex-1 relative w-full h-full justify-center">
                  <span className="text-[10px] uppercase font-bold text-zinc-400 leading-none mb-1">Check-out</span>
                  <input 
                    type="date" 
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    onClick={(e) => {
                      try {
                        e.target.showPicker();
                      } catch (err) {
                        // Ignore
                      }
                    }}
                    className="opacity-0 absolute inset-0 w-full h-full z-10 cursor-pointer"
                    title="Check-out"
                  />
                  <span className="text-sm font-medium text-zinc-800 pt-0.5 whitespace-nowrap overflow-hidden text-ellipsis">
                    {checkOut ? checkOut.split('-').reverse().join('/') : 'Add dates'}
                  </span>
                </div>
              </div>
            </div>

            {/* Search Button */}
            <button 
              onClick={handleSearch}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-10 md:px-12 transition-colors flex items-center justify-center shrink-0"
            >
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchForm;
