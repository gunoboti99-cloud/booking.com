/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  MapPin, Sparkles, Star, Wifi, Zap, Utensils, Shield, Phone, Mail, 
  Languages, Calendar, DollarSign, Users, Menu, X, ChevronDown, 
  Trash2, Receipt, ArrowRight, Bed, Maximize, Coffee, ArrowDown, HelpCircle,
  Car, MessageSquare, ExternalLink
} from "lucide-react";

import { dubaiRooms, dubaiAmenities, savarAttractions, customerReviews, dubaiFaqs, FACEBOOK_PAGE_URL, GOOGLE_MAPS_LOCATION_URL } from "./data";
import SavarMap from "./components/SavarMap";
import BookingInquirySection from "./components/BookingInquirySection";
import ConciergeChat from "./components/ConciergeChat";
import PhotoGallerySection from "./components/PhotoGallerySection";

export default function App() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [activeFaq, setActiveFaq] = useState<string | null>("faq-1");

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleLanguage = () => {
    setLang((prev) => (prev === "bn" ? "en" : "bn"));
  };

  const handleSelectRoom = (roomId: string) => {
    setSelectedRoomId(roomId);
    
    // Smooth scroll to the inquiry section
    const element = document.getElementById("booking-inquiry-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCF9] font-sans text-stone-900 selection:bg-amber-100 selection:text-[#854D0E] relative">
      
      {/* Top Notice Header bar */}
      <div className="bg-[#1C1917] text-[#FAF8F5] py-2 px-4 shadow-inner text-[11px] md:text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-amber-400 font-medium">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>
                {lang === "bn" 
                  ? "সাভারের সবচেয়ে প্রিমিয়াম এবং আরামদায়ক গেস্ট হাউস" 
                  : "Savar's Most Premium & Cozy Guest House"}
              </span>
            </span>
            <span className="hidden md:inline text-stone-400">|</span>
            <a 
              href="https://share.google/6YEqN8H1nuFaoNcie" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hidden md:flex items-center gap-1 text-stone-300 hover:text-amber-400 transition-colors"
              title="Open location on Google Maps"
            >
              <MapPin className="w-3 h-3 text-amber-500" />
              <span>{lang === "bn" ? "সাভার বাসস্ট্যান্ড, ক্যাপ্টেন সামাদ টাওয়ার, লিফট-৫ (ম্যাপ দেখুন)" : "Savar Bus Stand, Captain Samad Tower, Lift-5 (View Map)"}</span>
            </a>
          </div>
          
          <div className="flex items-center gap-3 md:gap-4 font-mono font-medium">
            <a href="tel:+8801304964077" className="flex items-center gap-1 text-stone-300 hover:text-amber-400 transition-colors">
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>01304-964077 ({lang === "bn" ? "শুভ - সুপারভাইজার" : "Shuvo - Supervisor"})</span>
            </a>

            <a
              href="https://wa.me/8801304964077"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white text-[10.5px] px-2.5 py-0.5 rounded-full transition-colors font-sans font-semibold"
              title="Chat on WhatsApp"
            >
              <MessageSquare className="w-3 h-3 fill-white" />
              <span>WhatsApp</span>
            </a>

            <a
              href={FACEBOOK_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 bg-[#1877F2] hover:bg-[#166fe5] text-white text-[10.5px] px-2.5 py-0.5 rounded-full transition-colors font-sans font-semibold"
              title="Visit Official Facebook Page"
            >
              <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span>Facebook</span>
            </a>
            
            {/* Quick language toggle floating pill */}
            <button
              onClick={toggleLanguage}
              id="lang-toggler-top"
              className="bg-stone-800 hover:bg-stone-700 text-amber-400 hover:text-amber-300 text-[10.5px] px-2.5 py-0.5 rounded-full border border-stone-700/80 cursor-pointer flex items-center gap-1.5 transition-colors uppercase font-sans font-semibold"
            >
              <Languages className="w-3 h-3" />
              <span>{lang === "bn" ? "English" : "বাংলা"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Luxury Header Navigation (Ivory glass blur) */}
      <header className="sticky top-0 z-40 glass-light transition duration-300 shadow-sm border-b border-[#E7DDCB]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3.5 flex justify-between items-center">
          
          {/* Logo Brand Brandings */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-[#B45309] text-[#FDFCF7] flex flex-col items-center justify-center font-bold tracking-tight shadow-sm md:text-lg animate-fade-in font-serif">
              <span>D</span>
              <span className="text-[9px] -mt-2 uppercase tracking-widest font-sans font-light">GH</span>
            </div>
            <div>
              <h1 className="font-serif text-lg md:text-xl font-bold tracking-tight text-stone-900">
                {lang === "bn" ? "দুবাই গেস্ট হাউস" : "Dubai Guest House"}
              </h1>
              <p className="text-[10px] md:text-xs text-stone-500 tracking-wide font-sans leading-none mt-0.5 uppercase">
                {lang === "bn" ? "সাভার, ঢাকা — প্রিমিয়াম আবাসন" : "Savar, Dhaka — Executive Stay"}
              </p>
            </div>
          </div>

          {/* Desktop Navigation Linkages */}
          <nav className="hidden lg:flex items-center gap-7 text-xs md:text-sm font-medium text-stone-700">
            <a href="#hero-section" className="hover:text-amber-800 transition">{lang === "bn" ? "হোম" : "Home"}</a>
            <a href="#rooms-section" className="hover:text-amber-800 transition">{lang === "bn" ? "রুম ক্যাটাগরি" : "Suites"}</a>
            <a href="#photo-gallery-section" className="hover:text-amber-800 transition font-semibold text-amber-800 flex items-center gap-1">
              <span>{lang === "bn" ? "ফটো গ্যালারি" : "Photo Gallery"}</span>
            </a>
            <a href="#amenities-section" className="hover:text-amber-800 transition">{lang === "bn" ? "সুবিধাসমূহ" : "Amenities"}</a>
            <a href="#savar-map-section" className="hover:text-amber-800 transition">{lang === "bn" ? "লোকেশন গাইড" : "Location Guide"}</a>
            <a href="#booking-inquiry-section" className="hover:text-amber-800 transition">{lang === "bn" ? "বুকিং ক্যালকুলেটর" : "Inquiry Desk"}</a>
            <a href="#faq-section" className="hover:text-amber-800 transition">{lang === "bn" ? "জিজ্ঞাসা" : "FAQs"}</a>
          </nav>

          {/* Quick Action reservation button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#booking-inquiry-section"
              className="bg-[#B45309] hover:bg-[#92400E] text-white px-4 md:px-5 py-2 rounded-lg text-xs font-semibold cursor-pointer shadow-xs transition duration-200"
            >
              {lang === "bn" ? "ইনস্ট্যান্ট বুকিং শুরু করুন" : "Reserve Your Suite"}
            </a>
          </div>

          {/* Mobile Hamburguer drawer toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-drawer-toggle"
            className="lg:hidden p-1.5 text-stone-800 hover:bg-stone-100 rounded-lg cursor-pointer"
            aria-label="Toggle Navigation Drawer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer popup */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-[#E7DDCB] px-6 py-6 space-y-4 animate-fade-in-down">
            <div className="flex flex-col gap-3 font-medium text-stone-700 text-sm">
              <a href="#hero-section" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-800 py-1">{lang === "bn" ? "হোম" : "Home"}</a>
              <a href="#rooms-section" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-800 py-1">{lang === "bn" ? "রুম ক্যাটাগরি" : "Suites"}</a>
              <a href="#photo-gallery-section" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-800 font-semibold text-amber-800 py-1">{lang === "bn" ? "ফটো গ্যালারি" : "Photo Gallery"}</a>
              <a href="#amenities-section" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-800 py-1">{lang === "bn" ? "সুবিধাসমূহ" : "Amenities"}</a>
              <a href="#savar-map-section" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-800 py-1">{lang === "bn" ? "লোকেশন গাইড" : "Location Guide"}</a>
              <a href="#booking-inquiry-section" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-800 py-1">{lang === "bn" ? "বুকিং ক্যালকুলেটর" : "Inquiry Desk"}</a>
              <a href="#faq-section" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-800 py-1">{lang === "bn" ? "জিজ্ঞাসা" : "FAQs"}</a>
            </div>
            <div className="h-px bg-stone-100 my-4" />
            <a
              href="#booking-inquiry-section"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full bg-[#B45309] text-white text-center py-2.5 rounded-lg text-xs font-semibold cursor-pointer hover:bg-stone-800 transition"
            >
              {lang === "bn" ? "রুম বুকিং শুরু করুন" : "Reserve Your Suite"}
            </a>
          </div>
        )}
      </header>

      {/* Main Container contents */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-16">
        
        {/* Hero Section */}
        <section id="hero-section" className="relative rounded-2xl md:rounded-3xl overflow-hidden bg-stone-950 text-white min-h-[460px] md:min-h-[580px] flex items-center shadow-lg">
          {/* Hero background image generated via tool */}
          <div className="absolute inset-0 z-0">
            <img
              src="/src/assets/images/dubai_house_hero_1779398485894.png"
              alt="Dubai Guest House Savar luxury lobby preview"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-35"
            />
            {/* Elegant dark radial and linear gradients for textual contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent" />
          </div>

          <div className="relative z-10 w-full max-w-3xl px-6 md:px-12 py-10 space-y-6 md:space-y-8">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1.5 rounded-full text-amber-400 font-semibold text-xs tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {lang === "bn" ? "সাভারে রাজকীয় আতিথেয়তা" : "Bespoke Hospitality Near JU Campus"}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-[#FDFCF7]">
              {lang === "bn" ? (
                <>
                  সাভারে প্রিমিয়াম এবং <span className="text-amber-400 block sm:inline">আরামদায়ক আবাসন</span>
                </>
              ) : (
                <>
                  Discover Premium Comfort & <span className="text-amber-400">Royal Stays</span> in Savar
                </>
              )}
            </h2>

            <p className="text-stone-300 text-sm md:text-lg max-w-xl leading-relaxed">
              {lang === "bn" ? (
                "সাভার বাসস্ট্যান্ডে মোড়ে মনোরম ও কোলাহলমুক্ত পরিবেশে অবস্থিত আমাদের 'Dubai Guest House'।আধুনিক কক্ষ এবং অভূতপূর্ব সুরক্ষায় অতিথি আপ্যায়নের জন্য আমরা ও আমি শুভ প্রতিশ্রুতিবদ্ধ।"
              ) : (
                "Dubai Guest House brings world-class hospitality to Savar Bus Stand. Enjoy modern rooms and unmatched security for your stays — managed attentively by supervisor Shuvo."
              )}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#rooms-section"
                className="bg-[#B45309] hover:bg-amber-700 text-[#FDFCF7] font-semibold text-xs md:text-sm px-6 py-3 rounded-xl transition duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md group border border-transparent hover:scale-101"
              >
                <span>{lang === "bn" ? "রুমসমূহ ও ভাড়া দেখুন" : "Explore Suites & Room Rates"}</span>
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </a>
              <a
                href="#booking-inquiry-section"
                className="bg-transparent hover:bg-stone-900 border border-stone-700 hover:border-amber-500/50 text-[#FDFCF7] font-semibold text-xs md:text-sm px-6 py-3 rounded-xl transition duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{lang === "bn" ? "ইনকুয়ারি করুন" : "Send Booking Inquiry"}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Quick trust bullet stats line */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6 pt-6 border-t border-stone-800/60 max-w-2xl text-xs font-mono text-stone-300">
              <div className="flex items-center gap-2.5">
                <Wifi className="w-3.5 h-3.5 text-amber-500" />
                <span>{lang === "bn" ? "সার্বক্ষণিক ৫জি ওয়াই-ফাই" : "Constant 5G Wifi"}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Shield className="w-3.5 h-3.5 text-amber-500" />
                <span>{lang === "bn" ? "২৪/৭ সিসি ক্যামেরা" : "Surveillance CCTV"}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Coffee className="w-3.5 h-3.5 text-amber-500" />
                <span>{lang === "bn" ? "বুফে প্রাতরাশ (আসছে)" : "Buffet Breakfast (Coming Soon)"}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>{lang === "bn" ? "সম্পূর্ণ এসি কামরা" : "All Room AirCon"}</span>
              </div>
            </div>

          </div>
        </section>

        {/* Guest House Welcome Introduction Message (Inspired by Dubai standards) */}
        <section className="bg-[#FAF1E3]/40 border border-[#E7DDCB] rounded-2xl p-6 md:p-10 flex flex-col md:flex-row gap-8 items-center">
          <div className="w-full md:w-3/12 flex flex-col items-center justify-center text-center pb-4 md:pb-0 md:border-r border-stone-300/40">
            <span className="text-4xl text-amber-800">Assalamu Alaikum</span>
            <span className="font-serif italic text-lg md:text-xl font-medium text-stone-700 mt-2">
              {lang === "bn" ? "সুস্বাগতম" : "Welcome"}
            </span>
          </div>
          <div className="w-full md:w-9/12 text-stone-700 text-sm md:text-base leading-relaxed space-y-4">
            <p>
              {lang === "bn" ? (
                <span>
                  আসসালামু আলাইকুম। আপনি কি সাভারে চমৎকার এবং আরামদায়ক আবাসন খুঁজছেন? তাহলে আপনাকে আন্তরিকভাবে স্বাগত আমাদের <strong>'Dubai Guest House'</strong>-এ। আমরা সাভার বাসস্ট্যান্ডের মোড়ে, সম্পূর্ণ কোলাহলমুক্ত ও নিরাপদ পরিবেশে মানসম্মত আতিথেয়তা নিয়ে দাঁড়িয়ে আছি আমি আপনাদের ভাই  শুভ।
                </span>
              ) : (
                <span>
                  Greetings! Are you looking for comfortable accommodation in Savar? Then we cordially welcome you to our <strong>'Dubai Guest House'</strong>. Located right at Savar Bus Stand, in a quiet and secure environment, we are committed to offering quality hospitality — hosted attentively by your brother Shuvo.
                </span>
              )}
            </p>
            <p>
              {lang === "bn" ? (
                "আমাদের প্রতিটি রুম  সুন্দর, আধুনিক ও এটাস্ট বাথরুম , আরামদায়ক প্এরিবেশ এবং সেরা মানের সেবা ও রঙ্গিন সার্ভিস দিয়ে সাজানো হয়েছে। জাহাঙ্গীরনগর বিশ্ববিদ্যালয় কিংবা জাতীয় স্মৃতিসৌধ দেখার পরিকল্পনা হোক, কিংবা সাভার ইপিজেড,এনাম মেদিকেল ,সাভার নিউমার্কেট  বা সাভার সেনানিবাসের কোনো কর্পোরেট ভিউ- আমাদের লোকেশন আপনাকে দেবে যাতায়াতের অতুলনীয় গতি ও সুবিধা।"
              ) : (
                "Each of our rooms is decorated with beautiful, modern attached bathrooms, a relaxing atmosphere, and top-quality services. Whether your plan includes visiting Jahangirnagar University, the National Martyrs' Memorial, or corporate visits to Savar EPZ, Enam Medical, Savar New Market, or Savar Cantonment — our location offers unmatched commute speed and convenience."
              )}
            </p>
          </div>
        </section>

        {/* Premium Room Showcase */}
        <section id="rooms-section" className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-[#FAF1E3] px-3.5 py-1 rounded-full uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#B45309]" />
              {lang === "bn" ? "আমাদের রুমসমূহ" : "Premium Suites & Rooms"}
            </div>
            
            <h3 className="font-serif text-3xl md:text-4xl font-semibold text-stone-900 leading-tight">
              {lang === "bn" ? "আপনার বিশ্রামের জন্য নিখুঁত কক্ষ" : "Crafted Rooms For Splendid Relaxation"}
            </h3>
            
            <p className="text-gray-500 text-sm md:text-base">
              {lang === "bn" ? "স্বচ্ছতা এবং আধুনিক আভিজাত্যে সাজানো প্রতিটি রুম। বেছে নিন আপনার প্রয়োজনীয় আবাসন।" : "Explore our handpicked rooms tailored with magnificent layouts, fast fiber connections, and luxury amenities."}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {dubaiRooms.map((room) => (
              <div 
                key={room.id}
                className="bg-white border border-[#E7DDCB] hover:border-amber-500/40 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col group"
              >
                
                {/* Room card Preview Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                  <img
                    src={room.imageUrl}
                    alt={lang === "bn" ? room.nameBn : room.nameEn}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {room.featured && (
                    <span className="absolute top-4 left-4 bg-amber-700 text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full flex items-center gap-1">
                      <Sparkles className="w-3 h-3 fill-white" />
                      {lang === "bn" ? "জনপ্রিয়৷" : "Most Popular"}
                    </span>
                  )}
                  {/* Overlaid price badge */}
                  <div className="absolute bottom-4 right-4 bg-stone-950/80 backdrop-blur-xs text-[#FDFCF7] px-4 py-1.5 rounded-lg border border-stone-800 font-mono flex flex-col items-end">
                    <span className="text-[9px] text-[#CA8A04] uppercase tracking-wider font-sans font-light leading-none">
                      {lang === "bn" ? "২৪/৭ চেক-ইন শুরু" : "24/7 Check-In From"}
                    </span>
                    <span className="text-base font-bold leading-none mt-1">৳1,500</span>
                  </div>
                </div>

                {/* Rooms Details body */}
                <div className="p-6 md:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <h4 className="font-serif text-lg md:text-xl font-bold text-stone-900 group-hover:text-amber-800 transition duration-200">
                      {lang === "bn" ? room.nameBn : room.nameEn}
                    </h4>
                    
                    <p className="text-[11.5px] italic text-amber-800 font-medium mt-1 leading-snug">
                      {lang === "bn" ? room.taglineBn : room.taglineEn}
                    </p>

                    {/* Day & Night Package Tariffs badge */}
                    <div className="mt-3 p-2.5 bg-[#FAF1E3]/80 border border-amber-200/80 rounded-xl text-[11px] font-mono text-stone-800 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="font-sans text-[10.5px] text-stone-600 font-semibold">☀️ {lang === "bn" ? "ডে স্টে (১২ ঘণ্টা):" : "Day Stay (12h):"}</span>
                        <span className="font-bold text-amber-900">৳১,৫০০ (নন-এসি) | ৳২,২০০ (এসি)</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-sans text-[10.5px] text-stone-600 font-semibold">🌙 {lang === "bn" ? "নাইট স্টে (রাত্রীযাপন):" : "Night Stay:"}</span>
                        <span className="font-bold text-amber-900">৳১,৬০০ (নন-এসি) | ৳২,৪০০ (এসি)</span>
                      </div>
                    </div>

                    <p className="text-gray-600 text-xs md:text-sm mt-3 leading-relaxed">
                      {lang === "bn" ? room.descriptionBn : room.descriptionEn}
                    </p>

                    {/* Meta specifics stats */}
                    <div className="grid grid-cols-3 gap-2 border-t border-b border-stone-100 my-4 py-3 text-[11px] font-mono text-gray-500">
                      <div className="flex flex-col items-center text-center">
                        <Bed className="w-4 h-4 text-stone-400 mb-1" />
                        <span className="text-stone-800 font-semibold leading-tight">
                          {lang === "bn" ? "বেড টাইপ" : "Bed Setup"}
                        </span>
                        <span className="text-[9.5px] mt-0.5 max-w-[120px] truncate">
                          {lang === "bn" ? room.bedTypeBn : room.bedTypeEn}
                        </span>
                      </div>
                      <div className="flex flex-col items-center text-center border-l border-r border-stone-100">
                        <Users className="w-4 h-4 text-stone-400 mb-1" />
                        <span className="text-stone-800 font-semibold leading-tight">
                          {lang === "bn" ? "ধারণক্ষমতা" : "Capacity"}
                        </span>
                        <span className="text-[9.5px] mt-0.5">
                          {room.capacity} {lang === "bn" ? "জন মেহমান" : "Guests Max"}
                        </span>
                      </div>
                      <div className="flex flex-col items-center text-center">
                        <Maximize className="w-4 h-4 text-stone-400 mb-1" />
                        <span className="text-stone-800 font-semibold leading-tight">
                          {lang === "bn" ? "রুমের সাইজ" : "Space Size"}
                        </span>
                        <span className="text-[9.5px] mt-0.5">{room.sizeSft} Sq.Ft</span>
                      </div>
                    </div>

                    {/* Amenities Checklist tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {(lang === "bn" ? room.amenitiesBn : room.amenitiesEn).map((tag, i) => (
                        <span key={i} className="text-[10px] text-stone-600 bg-stone-100 border border-stone-200/50 px-2 py-0.5 rounded-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Booking selection action trigger button */}
                  <button
                    onClick={() => handleSelectRoom(room.id)}
                    id={`select-room-booking-${room.id}`}
                    className="w-full bg-[#1C1917] hover:bg-[#B45309] text-white py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors duration-200 flex items-center justify-center gap-1.5"
                  >
                    <span>{lang === "bn" ? "রুমটি বুকিং করতে নির্বাচন করুন" : "Select for Booking Inquiry"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                </div>

              </div>
            ))}
          </div>

        </section>

        {/* Photo Gallery Section */}
        <PhotoGallerySection lang={lang} />

        {/* Global Amenities bento and description */}
        <section id="amenities-section" className="space-y-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h3 className="font-serif text-3xl md:text-4xl font-semibold text-stone-900 leading-tight">
              {lang === "bn" ? "বিলাসবহুল ও প্রিমিয়াম সুবিধাসমূহ" : "Bespoke Hospitality Amenities"}
            </h3>
            <p className="text-gray-500 text-sm md:text-base">
              {lang === "bn" ? "দুবাই গেস্ট হাউসে প্রতিটি বিবরণ পরিমাপ করা হয়েছে আপনার নিখুঁত আরাম নিশ্চিত করার স্বার্থে।" : "Every amenity has been carefully designed to give you a smooth corporate stay or personal break in Savar."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dubaiAmenities.map((item) => {
              // Map icons names string to matching Lucide React component
              let IconComponent = Wifi;
              if (item.id === "power") IconComponent = Zap;
              if (item.id === "breakfast") IconComponent = Utensils;
              if (item.id === "security") IconComponent = Shield;
              if (item.id === "laundry") IconComponent = Zap; // Shirt replacement or fallback
              if (item.id === "shuttle") IconComponent = Car;

              return (
                <div 
                  key={item.id}
                  className="bg-white border border-[#E7DDCB] p-5 rounded-2xl shadow-2xs hover:shadow-xs transition duration-200 flex items-start gap-4 relative overflow-hidden"
                >
                  <div className="p-3 bg-[#FAF1E3] rounded-xl text-[#854D0E] shrink-0">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2 mb-1 flex-wrap">
                      <h4 className="font-serif text-sm md:text-base font-bold text-stone-900">
                        {lang === "bn" ? item.nameBn : item.nameEn}
                      </h4>
                      {item.comingSoon && (
                        <span className="bg-amber-100 text-amber-800 border border-amber-300/80 text-[10px] font-bold px-2.5 py-0.5 rounded-full tracking-wide uppercase">
                          {lang === "bn" ? "কমিং সুন" : "Coming Soon"}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 text-xs md:text-sm leading-relaxed font-light">
                      {lang === "bn" ? item.descriptionBn : item.descriptionEn}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </section>

        {/* Interactive map representing landmarks around Savar CMB Crossing and JU Campus */}
        <SavarMap lang={lang} />

        {/* Dynamic Booking/Reservation Form & Calculator */}
        <section>
          <BookingInquirySection 
            lang={lang} 
            selectedRoomId={selectedRoomId} 
            onClearRoomSelection={() => setSelectedRoomId(null)} 
          />
        </section>

        {/* Customer Reviews/Testimonials Carousel-like list Grid */}
        <section className="bg-stone-900 text-white rounded-2xl md:rounded-3xl p-6 md:p-10 space-y-8 shadow-md">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-[10px] bg-stone-800 text-amber-400 font-mono px-3 py-1 rounded-full uppercase tracking-widest font-semibold">
              Host Feedback
            </span>
            <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#FDFCF7]">
              {lang === "bn" ? "অতিথিদের মুখে আমাদের গল্প" : "Treasured Feedback From Guests"}
            </h3>
            <p className="text-stone-400 text-xs md:text-sm">
              {lang === "bn" ? "বিরামহীন সেবা দেওয়ার যে আনন্দ, তা প্রতিফলিত হয় আমাদের সম্মানিত মেহমানদের বক্তব্যে।" : "Discover why business travelers, national dignitaries, and families rate us as Savar's best guest house."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {customerReviews.map((rev) => (
              <div 
                key={rev.id}
                className="bg-stone-950/40 border border-stone-800 rounded-2xl p-5 md:p-6 flex flex-col justify-between space-y-4 shadow-sm"
              >
                <div className="space-y-3">
                  {/* Golden five stars */}
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-amber-400 stroke-amber-500" />
                    ))}
                  </div>
                  
                  <p className="text-stone-300 text-xs md:text-sm italic leading-relaxed">
                    "{lang === "bn" ? rev.commentBn : rev.commentEn}"
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-800 flex justify-between items-center text-xs">
                  <div>
                    <h5 className="font-semibold text-white">
                      {lang === "bn" ? rev.authorBn : rev.authorEn}
                    </h5>
                    <p className="text-stone-500 text-[10.5px]">
                      {lang === "bn" ? rev.roleBn : rev.roleEn}
                    </p>
                  </div>
                  <span className="text-[10px] text-stone-500 font-mono">
                    {lang === "bn" ? rev.dateBn : rev.dateEn}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Rich Accordeons for FAQs questions answers */}
        <section id="faq-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-4 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-[#FAF1E3] px-3.5 py-1 rounded-full uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5" />
              {lang === "bn" ? "জিজ্ঞাসাবলী" : "FAQ Desk"}
            </span>

            <h3 className="font-serif text-2xl md:text-3xl font-semibold text-stone-900 leading-tight">
              {lang === "bn" ? "সাধারণ প্রশ্ন ও উত্তর" : "Have Questions About Your Stay?"}
            </h3>

            <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
              {lang === "bn" 
                ? "আমাদের চেক-ইন নীতিমালা, খাবারের সুবিধা বা সাভার সিএমবি মোড় সংক্রান্ত যেকোনো তথ্যের জন্য নিচে ক্লিক করুন।" 
                : "Find convenient answers regarding check-in timings, buffet breakfast access, booking changes and general Savar transit policies."}
            </p>

            <div className="bg-[#FAF8F5] border border-[#E7DDCB] p-4 rounded-xl text-xs space-y-3 mt-4 text-stone-700">
              <span className="font-semibold text-stone-900 block">{lang === "bn" ? "সরাসরি রুম বুকিং হেল্পলাইন" : "Direct Room Booking Helpline"}</span>
              <p className="text-gray-500 leading-relaxed text-[11px]">
                {lang === "bn" ? "যেকোনো সাহায্য বা দ্রুত বুকিংয়ের জন্য আমাদের সুপারভাইজারের সাথে যোগাযোগ করুন।" : "Contact our supervisor for instant booking or custom requests."}
              </p>
              <div className="flex flex-col gap-2 pt-1">
                <a href="tel:+8801304964077" className="inline-flex items-center gap-1.5 font-bold text-amber-800 hover:underline">
                  <Phone className="w-3.5 h-3.5" />
                  <span>01304-964077 - {lang === "bn" ? "শুভ (সুপারভাইজার)" : "Shuvo (Supervisor)"}</span>
                </a>
                <a 
                  href="https://wa.me/8801304964077" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:underline"
                >
                  <MessageSquare className="w-3.5 h-3.5 fill-emerald-700" />
                  <span>{lang === "bn" ? "হোয়াটসঅ্যাপে মেসেজ পাঠান (WhatsApp)" : "Send WhatsApp Message"}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 bg-white border border-stone-200 p-4 md:p-6 rounded-2xl shadow-3xs space-y-3">
            {dubaiFaqs.map((faq) => {
              const isActive = activeFaq === faq.id;
              return (
                <div 
                  key={faq.id}
                  className="border border-stone-100 rounded-xl overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setActiveFaq(isActive ? null : faq.id)}
                    id={`faq-btn-${faq.id}`}
                    className="w-full flex items-center justify-between text-left p-4 bg-stone-50 hover:bg-stone-100/50 transition-colors cursor-pointer"
                  >
                    <span className="font-semibold text-stone-900 text-xs md:text-sm pr-4">
                      {lang === "bn" ? faq.questionBn : faq.questionEn}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-stone-500 shrink-0 transition-transform duration-200 ${isActive ? "rotate-180" : ""}`} />
                  </button>

                  {isActive && (
                    <div className="p-4 bg-white text-gray-600 text-xs md:text-sm leading-relaxed border-t border-stone-100 animate-slide-up">
                      {lang === "bn" ? faq.answerBn : faq.answerEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </section>

      </main>

      {/* Embedded Floating Concierge Chat component */}
      <ConciergeChat lang={lang} />

      {/* Styled Footer for Dubai Guest House Savar */}
      <footer className="bg-[#1C1917] text-[#FAF8F5] border-t border-stone-800 mt-20 pt-16 pb-8 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-700 font-bold flex items-center justify-center text-white text-sm font-serif">
                D
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold">
                  {lang === "bn" ? "দুবাই গেস্ট হাউস" : "Dubai Guest House"}
                </h4>
                <p className="text-[10px] text-amber-500 tracking-wider font-light uppercase">
                  {lang === "bn" ? "প্রিমিয়াম ও নিরাপদ আবাসন" : "Luxury Boutique Accommodation"}
                </p>
              </div>
            </div>
            
            <p className="text-stone-400 text-xs leading-relaxed font-light">
              {lang === "bn"
                ? "সাভার বাসস্ট্যান্ডের ক্যাপ্টেন সামাদ টাওয়ারে (লিফট-৫) আমাদের অবস্থান। সাভারে ভ্রমণকারী, চাকরিপ্রার্থী ও কর্পোরেট মেহমানদের জন্য প্রিমিয়াম ও নিরাপদ আবাসন।"
                : "Savar's leading Executive Stay at Savar Bus Stand, Captain Samad Tower (Lift-5). Safe, cozy, and private accommodation."}
            </p>

            <a 
              href={FACEBOOK_PAGE_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 bg-[#1877F2] hover:bg-[#166fe5] text-white text-xs px-3.5 py-1.5 rounded-lg font-medium transition shadow-xs mt-2"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span>{lang === "bn" ? "অফিসিয়াল ফেসবুক পেজ" : "Official Facebook Page"}</span>
            </a>
          </div>

          <div>
            <h5 className="font-serif text-amber-400 text-xs uppercase tracking-wider mb-4 font-bold">
              {lang === "bn" ? "রুম ক্যাটাগরি" : "Room Categories"}
            </h5>
            <ul className="space-y-2.5 text-xs text-stone-400 font-light font-mono">
              <li>
                <a href="#rooms-section" className="hover:text-white transition">
                  {lang === "bn" ? "এসি রুম (AC Room)" : "AC Room"}
                </a>
              </li>
              <li>
                <a href="#rooms-section" className="hover:text-white transition">
                  {lang === "bn" ? "নন-এসি রুম (Non-AC Room)" : "Non-AC Room"}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-serif text-amber-400 text-xs uppercase tracking-wider mb-4 font-bold">
              {lang === "bn" ? "যোগাযোগ ও রুম বুকিং" : "Room Booking & Desk"}
            </h5>
            <ul className="space-y-3 text-xs text-stone-400 font-light">
              <li className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <a href="tel:+8801304964077" className="font-mono text-white hover:text-amber-400 transition font-medium block">
                    01304-964077
                  </a>
                  <span className="text-[10.5px] text-stone-400">
                    {lang === "bn" ? "শুভ (সুপারভাইজার)" : "Shuvo (Supervisor)"}
                  </span>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <a 
                  href="https://wa.me/8801304964077" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-emerald-400 hover:underline flex items-center gap-1 font-medium"
                >
                  <span>WhatsApp Chat</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-stone-200 font-medium">
                    {lang === "bn" 
                      ? "সাভার বাসস্ট্যান্ড, ক্যাপ্টেন সামাদ টাওয়ার, লিফট-৫, সাভার, ঢাকা।" 
                      : "Savar Bus Stand, Captain Samad Tower, Lift-5, Savar, Dhaka."}
                  </span>
                  <a 
                    href="https://share.google/6YEqN8H1nuFaoNcie" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-amber-400 hover:underline text-[11px] inline-flex items-center gap-1 mt-1 font-medium"
                  >
                    <span>{lang === "bn" ? "গুগল ম্যাপে লোকেশন দেখুন" : "Open Location in Google Maps"}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-serif text-amber-400 text-xs uppercase tracking-wider mb-4 font-bold">
              {lang === "bn" ? "আশেপাশের পর্যটন" : "Local Attractions"}
            </h5>
            <ul className="space-y-2 text-xs text-stone-400 font-light">
              {savarAttractions.map((attr) => (
                <li key={attr.id} className="flex justify-between items-center gap-2 border-b border-stone-800/40 pb-1.5">
                  <span>{lang === "bn" ? attr.nameBn : attr.nameEn}</span>
                  <span className="text-[10px] text-amber-500/80 shrink-0">
                    {lang === "bn" ? attr.distanceBn : attr.distanceEn}
                  </span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="h-px bg-stone-800 max-w-7xl mx-auto my-8" />

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-500 font-light font-mono">
          <p>
            &copy; 2026 {lang === "bn" ? "দুবাই গেস্ট হাউস সাভার" : "Dubai Guest House Savar"}. All rights preserved.
          </p>
          <div className="flex gap-4">
            <span>Powered by premium client-rich React</span>
            <span>•</span>
            <span>Made in Bangladesh</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
