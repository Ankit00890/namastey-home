import { } from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#2A2A2A] text-zinc-300 pt-16 pb-8 border-t-[8px] border-zinc-900 border-opacity-20 mt-12">
      {/* Top Section - Contact Info */}
      <div className="border-b border-zinc-800 pb-12 mb-12">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-zinc-800">
            
            {/* Phone */}
            <div className="flex items-center justify-center gap-4 py-4 md:py-0">
              <svg className="w-8 h-8 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="font-bold text-lg md:text-xl text-white">
                +91 9650187772
              </span>
            </div>

            {/* Address */}
            <div className="flex items-center justify-center gap-4 py-4 md:py-0 px-4">
              <svg className="w-8 h-8 text-zinc-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="font-bold text-sm md:text-base text-white leading-tight">
                J 203 GF Saket New Delhi 110017<br />IN
              </span>
            </div>

            {/* Email */}
            <div className="flex items-center justify-center gap-4 py-4 md:py-0">
              <svg className="w-8 h-8 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="font-bold text-sm md:text-base text-white">
                namasteyhomes@gmail.com
              </span>
            </div>

          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12 mb-16">
          
          {/* Logo & Company Name */}
          <div className="lg:col-span-1 flex flex-col items-start bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl w-max mb-6 self-start">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500 mb-2 mx-auto">
              <path d="M12 3C12 3 15.5 8 15.5 13C15.5 16 13 21 13 21" />
              <path d="M12 3C12 3 8.5 8 8.5 13C8.5 16 11 21 11 21" />
              <path d="M11 21L8 18M13 21L16 18" />
              <path d="M8 13C6 13 4.5 14.5 4.5 16.5C4.5 18.5 6 20 6 20" />
              <path d="M16 13C18 13 19.5 14.5 19.5 16.5C19.5 18.5 18 20 18 20" />
            </svg>
            <div className="text-center font-serif text-sm w-full">
              <div className="tracking-[0.2em] text-white uppercase">Namastey</div>
              <div className="tracking-[0.3em] text-zinc-400 uppercase text-[8px] mt-1">Homes</div>
            </div>
            
            <div className="mt-8 text-xs text-zinc-400 font-medium leading-relaxed text-left border-t border-zinc-800 pt-4 w-full">
              Namastey Homes<br />Techno Solutions Pvt<br />Ltd
            </div>
          </div>

          {/* Column 1 Links */}
          <div className="lg:col-span-1">
            <ul className="space-y-3 text-sm font-medium">
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                <span className="w-1 h-1 bg-zinc-600 rounded-full" /> About us
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full" /> Services
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full" /> Blog
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full" /> Gallery
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full" /> Contact us
              </li>
            </ul>
          </div>

          {/* Column 2 Links */}
          <div className="lg:col-span-1">
            <ul className="space-y-3 text-sm font-medium">
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full" /> Studio Apartment
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full" /> 1BHK
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full" /> 2BHK
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full" /> 3BHK
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full" /> 4BHK
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full" /> VILLA
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full" /> Farm House
              </li>
            </ul>
          </div>

          {/* Column 3 Links */}
          <div className="lg:col-span-1">
            <ul className="space-y-3 text-sm font-medium">
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full" /> Hotels
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full" /> Banquet
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full" /> Farm house
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full" /> villa
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full" /> Service apartment
              </li>
            </ul>
          </div>

          {/* Column 4 - Detailed Links */}
          <div className="lg:col-span-1">
            <ul className="space-y-4 text-sm font-medium pr-4">
              <li className="flex items-start gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full mt-2 shrink-0" /> <span className="leading-snug">Service Apartment in Delhi,NCR</span>
              </li>
              <li className="flex items-start gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full mt-2 shrink-0" /> <span className="leading-snug">Short Stay in Delhi</span>
              </li>
              <li className="flex items-start gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full mt-2 shrink-0" /> <span className="leading-snug">Long Stay in Delhi</span>
              </li>
              <li className="flex items-start gap-2 hover:text-white transition-colors cursor-pointer">
                 <span className="w-1 h-1 bg-zinc-600 rounded-full mt-2 shrink-0" /> <span className="leading-snug">Fully Frunished apartment in Saket , South Delhi</span>
              </li>
            </ul>
          </div>

          {/* Column 5 - Payments */}
          <div className="lg:col-span-1">
            <h4 className="text-white font-medium mb-6">We Accept</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {/* Payment Method Badges Simulation */}
              <div className="bg-white rounded p-1 flex items-center justify-center">
                <span className="text-[10px] font-bold text-blue-500">AMEX</span>
              </div>
              <div className="bg-white rounded p-1 flex items-center justify-center">
                <span className="text-[10px] font-bold text-red-500">MasterCard</span>
              </div>
              <div className="bg-white rounded p-1 flex items-center justify-center">
                <span className="text-[10px] font-bold text-blue-400">Paytm</span>
              </div>
              <div className="bg-white rounded p-1 flex items-center justify-center">
                <span className="text-[10px] font-bold text-zinc-800">RuPay</span>
              </div>
              <div className="bg-white rounded p-1 flex items-center justify-center">
                <span className="text-[10px] font-bold text-green-600">UPI</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal / SEO Links Area */}
      <div className="bg-[#1a1a1a] border-t border-zinc-800 py-12 px-6 lg:px-12 text-sm text-zinc-400">
        <div className="container mx-auto">
          {/* SEO Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-8 gap-y-10 text-[13px] pt-4">
            
            {/* Column 1 */}
            <div>
              <a href="#" className="block text-white font-bold mb-4 uppercase tracking-wider text-[11px] border-b border-zinc-800 pb-3 hover:text-red-500 transition-colors">Privacy Policy</a>
              <ul className="space-y-3">
                <li><a href="#" className="hover:text-white transition-colors">1bhk service apartment rent In Saket</a></li>
                <li><a href="#" className="hover:text-white transition-colors">service apartments near me</a></li>
                <li><a href="#" className="hover:text-white transition-colors">2BHK Serviced apartment in Saket</a></li>
                <li><a href="#" className="hover:text-white transition-colors">3BHK Serviced Apartment in South delhi, Saket</a></li>
                <li><a href="#" className="hover:text-white transition-colors">4 bhk service apartment in Saket, South Delhi</a></li>
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <a href="#" className="block text-white font-bold mb-4 uppercase tracking-wider text-[11px] border-b border-zinc-800 pb-3 hover:text-red-500 transition-colors">Refund and Returns Policy</a>
              <ul className="space-y-3">
                <li><a href="#" className="hover:text-white transition-colors">budget service apartments in south delhi</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Serviced Apartment Near Max Hospital Saket</a></li>
                <li><a href="#" className="hover:text-white transition-colors">service apartments in delhi on monthly basis in Saket</a></li>
                <li><a href="#" className="hover:text-white transition-colors">service apartments In new delhi</a></li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <a href="#" className="block text-white font-bold mb-4 uppercase tracking-wider text-[11px] border-b border-zinc-800 pb-3 hover:text-red-500 transition-colors">Terms and Conditions</a>
              <ul className="space-y-3">
                <li><a href="#" className="hover:text-white transition-colors">service apartments In south delhi</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Serviced Apartment In Anand Lok, Delhi</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Serviced Apartment In Hauz Khas Enclave</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Serviced Apartment in Neeti Bagh</a></li>
              </ul>
            </div>

            {/* Column 4 */}
            <div>
              <a href="#" className="block text-white font-bold mb-4 uppercase tracking-wider text-[11px] border-b border-zinc-800 pb-3 hover:text-red-500 transition-colors">Cancellation Policy</a>
              <ul className="space-y-3">
                <li><a href="#" className="hover:text-white transition-colors">Serviced Apartment in Uday Park</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Serviced Apartments in Defence Colony</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Serviced Apartments in Hauz Khas</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Serviced apartments near Sirifort Road</a></li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
