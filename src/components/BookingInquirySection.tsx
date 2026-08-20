/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Room, BookingInquiry } from "../types";
import { dubaiRooms } from "../data";
import { 
  Calendar, Users, Gift, Phone, Mail, User, Info, CheckCircle, Clock, 
  Trash2, Receipt, DollarSign, FileText, ArrowRight, MessageSquare, ExternalLink
} from "lucide-react";

interface BookingInquirySectionProps {
  lang: "bn" | "en";
  selectedRoomId: string | null;
  onClearRoomSelection: () => void;
}

export default function BookingInquirySection({ 
  lang, 
  selectedRoomId, 
  onClearRoomSelection 
}: BookingInquirySectionProps) {
  // Main form fields
  const [roomId, setRoomId] = useState<string>("ac-room");
  const [stayType, setStayType] = useState<"day_12h" | "night" | "full_stay">("day_12h");
  const [acPreference, setAcPreference] = useState<"ac" | "non_ac">("ac");
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [guestsCount, setGuestsCount] = useState(2);
  const [specialRequests, setSpecialRequests] = useState("");

  // States
  const [calculatedNights, setCalculatedNights] = useState(1);
  const [totalPrice, setTotalPrice] = useState(2200);
  const [savedInquiries, setSavedInquiries] = useState<BookingInquiry[]>([]);
  const [latestVoucher, setLatestVoucher] = useState<BookingInquiry | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Set default dates: check-in is tomorrow
  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    
    const dayAfter = new Date(tomorrow);
    dayAfter.setDate(tomorrow.getDate() + 1);

    setCheckInDate(tomorrow.toISOString().split("T")[0]);
    setCheckOutDate(dayAfter.toISOString().split("T")[0]);
  }, []);

  // Update room-id if parent page selected one
  useEffect(() => {
    if (selectedRoomId) {
      setRoomId(selectedRoomId);
      setValidationError(null);
    }
  }, [selectedRoomId]);

  // Load past orders
  useEffect(() => {
    try {
      const stored = localStorage.getItem("dgh_booking_inquiries");
      if (stored) {
        setSavedInquiries(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Local storage fetching error", e);
    }
  }, []);

  // Calculate pricing & stay mode
  useEffect(() => {
    const activeRoom = dubaiRooms.find((r) => r.id === roomId) || dubaiRooms[0];

    if (stayType === "day_12h") {
      setCalculatedNights(1);
      setTotalPrice(acPreference === "ac" ? 2200 : 1500);
      return;
    }

    if (stayType === "night") {
      setCalculatedNights(1);
      setTotalPrice(acPreference === "ac" ? 2400 : 1600);
      return;
    }

    // Full stay
    if (!checkInDate || !checkOutDate) {
      setCalculatedNights(1);
      setTotalPrice(activeRoom.pricePerNight);
      return;
    }

    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);

    if (end <= start) {
      setCalculatedNights(1);
      setTotalPrice(activeRoom.pricePerNight);
      return;
    }

    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    setCalculatedNights(diffDays);
    setTotalPrice(activeRoom.pricePerNight * diffDays);
  }, [roomId, stayType, acPreference, checkInDate, checkOutDate]);

  const activeRoom = dubaiRooms.find((r) => r.id === roomId) || dubaiRooms[0];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    // Validation checks
    if (!guestName.trim()) {
      setValidationError(lang === "bn" ? "অনুগ্রহ করে আপনার নাম প্রদান করুন।" : "Please provide your full name.");
      return;
    }
    if (!phone.trim()) {
      setValidationError(lang === "bn" ? "অনুগ্রহ করে একটি মোবাইল নম্বর দিন যেন আমরা যোগাযোগ করতে পারি।" : "Mobile number is requested for direct verification.");
      return;
    }
    
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);
    if (stayType === "full_stay" && end <= start) {
      setValidationError(lang === "bn" ? "চেক-আউটের তারিখ অবশ্যই চেক-ইনের পরবর্তী সময়ের হতে হবে।" : "Check-out date must be after check-in date.");
      return;
    }

    if (guestsCount > activeRoom.capacity) {
      setValidationError(
        lang === "bn" 
          ? `নির্বাচিত রুমটিতে সর্বোচ্চ ${activeRoom.capacity} জন অতিথি থাকতে পারবেন। অনুগ্রহ করে মেহমান সংখ্যা কমান বা বড় সুইট নির্বাচন করুন।`
          : `Selected room has a capacity of ${activeRoom.capacity} persons. Please decrease count or select family suite.`
      );
      return;
    }

    // Generate unique confirmation reference
    const randNum = Math.floor(1000 + Math.random() * 9000);
    const refCode = `DGH-SVR-${randNum}`;

    const newInquiry: BookingInquiry = {
      id: `inq-${Date.now()}`,
      guestName,
      phone,
      email: email || "N/A",
      checkInDate,
      checkOutDate: stayType === "full_stay" ? checkOutDate : checkInDate,
      roomId,
      stayType,
      acPreference,
      guestsCount,
      specialRequests: specialRequests || (lang === "bn" ? "কোনো বিশেষ অনুরোধ নেই" : "No special requests"),
      totalPrice,
      calculatedNights: stayType === "full_stay" ? calculatedNights : 1,
      referenceNumber: refCode,
      createdAt: new Date().toLocaleString(),
      status: "confirmed"
    };

    const updated = [newInquiry, ...savedInquiries];
    setSavedInquiries(updated);
    setLatestVoucher(newInquiry);
    localStorage.setItem("dgh_booking_inquiries", JSON.stringify(updated));

    // Reset input fields
    setGuestName("");
    setPhone("");
    setEmail("");
    setSpecialRequests("");
    onClearRoomSelection();
  };

  const deleteInquiry = (id: string) => {
    const updated = savedInquiries.filter((inq) => inq.id !== id);
    setSavedInquiries(updated);
    localStorage.setItem("dgh_booking_inquiries", JSON.stringify(updated));
    if (latestVoucher && latestVoucher.id === id) {
      setLatestVoucher(null);
    }
  };

  return (
    <div className="space-y-10" id="booking-inquiry-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Reservation Form Column */}
        <div className="lg:col-span-7 bg-white border border-[#E7DDCB] shadow-sm rounded-2xl overflow-hidden p-6 md:p-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-[#FAF1E3] p-2 rounded-lg text-amber-700">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-stone-900">
                {lang === "bn" ? "বুকিং আবেদন ও মূল্য হিসেব" : "Booking Inquiry & Instant Cost Calculator"}
              </h3>
              <p className="text-gray-500 text-xs md:text-sm mt-0.5">
                {lang === "bn" ? "কোনো অগ্রিম পেমেন্ট ছাড়া বিনামূল্যে আবেদন জমা দিন" : "Submit reservation detail instantly. No advance card required."}
              </p>
            </div>
          </div>

          {validationError && (
            <div className="bg-red-50 border border-red-200 text-red-800 text-xs md:text-sm p-4 rounded-xl mb-6 flex items-start gap-2.5">
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{validationError}</span>
            </div>
          )}

          <form onSubmit={handleBookingSubmit} className="space-y-6">
            
            {/* 24/7 Policy & Tariff Highlight Card */}
            <div className="bg-[#FAF1E3] border border-[#E7DDCB] p-4 rounded-xl space-y-2 text-xs">
              <div className="flex items-center justify-between text-stone-900 font-bold">
                <span className="flex items-center gap-1.5 text-amber-900">
                  <Clock className="w-4 h-4 text-amber-700" />
                  {lang === "bn" ? "২৪/৭ ফ্লেক্সিবল চেক-ইন ও চেক-আউট পলিসি" : "24/7 Flexible Check-in & Check-out Policy"}
                </span>
                <span className="bg-amber-800 text-white text-[10px] px-2 py-0.5 rounded-full uppercase">
                  {lang === "bn" ? "যেকোনো সময় চেক-ইন" : "Check-in Any Time"}
                </span>
              </div>
              <p className="text-stone-700 text-[11.5px] leading-relaxed">
                {lang === "bn" 
                  ? "• যেকোনো সময় চেক-ইন করার সুবিধা | চেক-আউট সময়সূচি: সকাল ৮:০০ টা থেকে রাত ৮:০০ টা পর্যন্ত।" 
                  : "• Check-in anytime 24/7 | Check-out timing schedule: 8:00 AM to 8:00 PM flexible shift."}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[11px] font-semibold text-amber-900">
                <div className="bg-white/80 p-2 rounded-lg border border-amber-200/60">
                  <span className="block text-[10px] text-gray-500 font-sans">{lang === "bn" ? "☀️ ডে স্টে (১২ ঘণ্টা)" : "☀️ Day Stay (12 Hours)"}</span>
                  <span>Non-AC: ৳1,500 | AC: ৳2,200</span>
                </div>
                <div className="bg-white/80 p-2 rounded-lg border border-amber-200/60">
                  <span className="block text-[10px] text-gray-500 font-sans">{lang === "bn" ? "🌙 নাইট স্টে (রাত্রীযাপন)" : "🌙 Night Stay"}</span>
                  <span>Non-AC: ৳1,600 | AC: ৳2,400</span>
                </div>
              </div>
            </div>

            {/* Stay Package Type Selection */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                {lang === "bn" ? "১) স্টে প্যাকেজ নির্বাচন করুন" : "1) Select Stay Package"}
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setStayType("day_12h")}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    stayType === "day_12h"
                      ? "bg-[#FAF1E3] border-[#B45309] ring-2 ring-amber-500/10 font-bold"
                      : "bg-white border-stone-200 hover:border-stone-400"
                  }`}
                >
                  <span className="block text-xs font-semibold text-stone-900">
                    {lang === "bn" ? "☀️ ডে স্টে (১২ ঘণ্টা)" : "☀️ Day Stay (12 Hours)"}
                  </span>
                  <span className="block text-[10.5px] text-amber-800 font-mono font-medium mt-1">
                    ৳১,৫০০ (নন-এসি) / ৳২,২০০ (এসি)
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setStayType("night")}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    stayType === "night"
                      ? "bg-[#FAF1E3] border-[#B45309] ring-2 ring-amber-500/10 font-bold"
                      : "bg-white border-stone-200 hover:border-stone-400"
                  }`}
                >
                  <span className="block text-xs font-semibold text-stone-900">
                    {lang === "bn" ? "🌙 নাইট স্টে (রাত্রীযাপন)" : "🌙 Night Stay"}
                  </span>
                  <span className="block text-[10.5px] text-amber-800 font-mono font-medium mt-1">
                    ৳১,৬০০ (নন-এসি) / ৳২,৪০০ (এসি)
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setStayType("full_stay")}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    stayType === "full_stay"
                      ? "bg-[#FAF1E3] border-[#B45309] ring-2 ring-amber-500/10 font-bold"
                      : "bg-white border-stone-200 hover:border-stone-400"
                  }`}
                >
                  <span className="block text-xs font-semibold text-stone-900">
                    {lang === "bn" ? "🏨 ফুল ২৪ ঘণ্টা / সুইট" : "🏨 Full 24-hr / Suite Stay"}
                  </span>
                  <span className="block text-[10.5px] text-amber-800 font-mono font-medium mt-1">
                    ৳৩,৫০0 - ৳৮,৫০০ / রাত
                  </span>
                </button>
              </div>
            </div>

            {/* AC Preference Selector (for Day / Night Stay) */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                {lang === "bn" ? "২) এসি নাকি নন-এসি রুম চান?" : "2) Air Conditioning Preference"}
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAcPreference("non_ac")}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    acPreference === "non_ac"
                      ? "bg-amber-100/80 border-amber-600 ring-2 ring-amber-500/10 font-bold text-amber-900"
                      : "bg-white border-stone-200 text-stone-700 hover:border-stone-400"
                  }`}
                >
                  <span className="text-xs font-semibold block">
                    {lang === "bn" ? "🌀 নন-এসি (Non-AC)" : "🌀 Non-AC Room"}
                  </span>
                  <span className="text-[10px] text-stone-500 font-mono">
                    {stayType === "day_12h" ? "৳১,৫০০" : stayType === "night" ? "৳১,৬০০" : "নরমাল ফ্যান সুবিধা"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setAcPreference("ac")}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    acPreference === "ac"
                      ? "bg-amber-800 text-white border-amber-800 shadow-xs font-bold"
                      : "bg-white border-stone-200 text-stone-700 hover:border-stone-400"
                  }`}
                >
                  <span className="text-xs font-semibold block">
                    {lang === "bn" ? "❄️ ফুল স্প্লিট এসি (AC)" : "❄️ Full Split AC"}
                  </span>
                  <span className="text-[10px] text-amber-200 font-mono">
                    {stayType === "day_12h" ? "৳২,২০০" : stayType === "night" ? "৳২,৪০০" : "শীতাতপ নিয়ন্ত্রিত"}
                  </span>
                </button>
              </div>
            </div>

            {/* Room selection */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                {lang === "bn" ? "৩) রুমের ডিজাইন ক্যাটাগরি" : "3) Select Preferred Room Type"}
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {dubaiRooms.map((room) => (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => setRoomId(room.id)}
                    className={`text-left p-3.5 rounded-xl border transition-all duration-200 flex flex-col justify-between ${
                      roomId === room.id
                        ? "bg-[#FAF1E3] border-[#B45309] ring-2 ring-amber-500/10"
                        : "bg-white border-stone-200 hover:border-stone-400"
                    }`}
                  >
                    <div>
                      <span className="block text-xs font-semibold text-stone-900">
                        {lang === "bn" ? room.nameBn : room.nameEn}
                      </span>
                      <span className="block text-[10.5px] text-gray-500 mt-1 leading-tight line-clamp-1">
                        {lang === "bn" ? room.taglineBn : room.taglineEn}
                      </span>
                    </div>
                    <div className="mt-3 pt-2 border-t border-dashed border-stone-200/80 flex items-baseline justify-between w-full">
                      <span className="text-[10px] text-gray-400">{lang === "bn" ? "ফুল ডে ফুল নাইট রেট" : "Full 24h Rate"}</span>
                      <span className="text-xs md:text-sm font-bold text-amber-800 font-mono">
                        ৳{room.pricePerNight}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Dates Selection block */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                  {lang === "bn" ? "চেক-ইন তারিখ (২৪/৭ যেকোনো সময়)" : "Check-In Date (Anytime 24/7)"}
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400 pointer-events-none">
                    <Calendar className="w-4 h-4" />
                  </span>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split("T")[0]}
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 text-xs md:text-sm"
                  />
                </div>
              </div>

              {stayType === "full_stay" && (
                <div>
                  <label className="block text-xs font-semibold text-[#1C1917] uppercase tracking-wider mb-2">
                    {lang === "bn" ? "চেক-আউট তারিখ" : "Check-Out Date"}
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400 pointer-events-none">
                      <Calendar className="w-4 h-4" />
                    </span>
                    <input
                      type="date"
                      required
                      min={checkInDate || new Date().toISOString().split("T")[0]}
                      value={checkOutDate}
                      onChange={(e) => setCheckOutDate(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 text-xs md:text-sm"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Guests count */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-semibold text-[#1C1917] uppercase tracking-wider">
                  {lang === "bn" ? "মেহমান সংখ্যা" : "Guests Count"}
                </label>
                <span className="text-[11px] text-amber-700 font-medium">
                  {lang === "bn" ? `রুমের সর্বোচ্চ ধারণ ক্ষমতা: ${activeRoom.capacity} জন` : `Room limit: max ${activeRoom.capacity} guests`}
                </span>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400 pointer-events-none">
                  <Users className="w-4 h-4" />
                </span>
                <select
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(Number(e.target.value))}
                  className="w-full pl-10 pr-4 py-2.5 border border-stone-300 rounded-xl text-stone-900 bg-white focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 text-xs md:text-sm cursor-pointer"
                >
                  {[1, 2, 3, 4, 5].map((num) => (
                    <option key={num} value={num}>
                      {num} {lang === "bn" ? "জন মেহমান" : "Guest(s)"}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Guest details form */}
            <div className="space-y-4 pt-2 border-t border-stone-100">
              <label className="block text-xs font-semibold text-[#1C1917] uppercase tracking-wider">
                {lang === "bn" ? "৪) যোগাযোগের তথ্য পূরণ করুন" : "4) Fill guest personal info"}
              </label>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400 pointer-events-none">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      required
                      placeholder={lang === "bn" ? "আপনার সম্পূর্ণ নাম" : "Your Full Name"}
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 text-xs md:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400 pointer-events-none">
                      <Phone className="w-4 h-4" />
                    </span>
                    <input
                      type="tel"
                      required
                      placeholder={lang === "bn" ? "মোবাইল নম্বর (+৮৮০)" : "Mobile Number (+880)"}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 text-xs md:text-sm"
                    />
                  </div>
                </div>
              </div>

              <div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400 pointer-events-none">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    placeholder={lang === "bn" ? "ইমেইল অ্যাড্রেস (অপশনাল)" : "Your Email Address (Optional)"}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 text-xs md:text-sm"
                  />
                </div>
              </div>

              <div>
                <textarea
                  rows={2}
                  placeholder={lang === "bn" ? "কোনো বিশেষ অনুরোধ (যেমন: আনুমানিক আসার সময়, সকালের নাস্তার মেনু সংক্রান্ত, অতিরিক্ত বালিশ)" : "Any Special requests, e.g. estimated arrival time, dietary preferences"}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full px-4 py-2.5 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 text-xs md:text-sm"
                />
              </div>
            </div>

            {/* Price Calculations breakdown preview */}
            <div className="bg-[#FAF8F5] border border-[#E7DDCB] p-4.5 rounded-xl space-y-2.5">
              <div className="flex justify-between items-center text-xs text-gray-600">
                <span>{lang === "bn" ? "স্টে প্যাকেজ:" : "Stay Package:"}</span>
                <span className="font-semibold text-stone-900">
                  {stayType === "day_12h" 
                    ? (lang === "bn" ? "☀️ ডে স্টে (১২ ঘণ্টা)" : "☀️ Day Stay (12 Hours)")
                    : stayType === "night"
                    ? (lang === "bn" ? "🌙 নাইট স্টে (রাত্রীযাপন)" : "🌙 Night Stay")
                    : (lang === "bn" ? "🏨 ফুল ২৪ ঘণ্টা স্টে" : "🏨 Full 24-hr Stay")}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs text-gray-600">
                <span>{lang === "bn" ? "এসি টাইপ:" : "AC Mode:"}</span>
                <span className="font-semibold text-amber-800">
                  {acPreference === "ac" 
                    ? (lang === "bn" ? "❄️ স্প্লিট এসি রুম" : "❄️ Full AC Room")
                    : (lang === "bn" ? "🌀 নন-এসি রুম" : "🌀 Non-AC Room")}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs text-gray-600">
                <span>{lang === "bn" ? "চেক-ইন এবং চেক-আউট পলিসি:" : "Check-in/Out Schedule:"}</span>
                <span className="font-mono text-stone-800 text-[11px]">
                  {lang === "bn" ? "২৪/৭ চেক-ইন (চেক-আউট: ৮:০০ টা - ৮:০০ টা)" : "Anytime Check-in (Check-out: 8 AM - 8 PM)"}
                </span>
              </div>
              <div className="h-px bg-stone-200 my-2" />
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-stone-900">
                  {lang === "bn" ? "সর্বমোট আনুমানিক মূল্য:" : "Total Estimated Bill:"}
                </span>
                <span className="text-lg md:text-xl font-bold font-mono text-[#854D0E]">
                  ৳{totalPrice}
                </span>
              </div>
            </div>

            <button
              type="submit"
              id="booking-submit-btn"
              className="w-full bg-[#B45309] hover:bg-[#92400E] text-white py-3 rounded-xl font-medium transition duration-200 cursor-pointer text-center text-xs md:text-sm flex items-center justify-center gap-2 shadow-xs"
            >
              <span>{lang === "bn" ? "বুকিং রিকোয়েস্ট সাবমিট করুন" : "Submit Booking Request"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Confirmation voucher details & History column */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Latest Confirmation Voucher Receipt */}
          {latestVoucher ? (
            <div className="bg-emerald-950 border-2 border-emerald-500/50 text-[#FDFCF7] rounded-2xl overflow-hidden shadow-md animate-fade-in">
              <div className="bg-emerald-900 p-5 border-b border-emerald-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <span className="text-xs uppercase tracking-wider font-semibold font-mono">
                    {lang === "bn" ? "আবেদন নিশ্চিত" : "Request Received"}
                  </span>
                </div>
                <span className="text-[10px] bg-emerald-800 text-emerald-300 font-mono px-2 py-0.5 rounded-full">
                  {latestVoucher.referenceNumber}
                </span>
              </div>

              <div className="p-5 md:p-6 space-y-4">
                <h4 className="font-serif text-lg font-bold">
                  {lang === "bn" ? "অভিনন্দন, আপনার হোটেল বুকিং রিকোয়েস্ট জমা হয়েছে!" : "Success! Your reservation request is saved!"}
                </h4>
                <p className="text-xs text-emerald-200 leading-relaxed">
                  {lang === "bn"
                    ? "আপনার রুমটি সাময়িকভাবে বরাদ্দ করা হয়েছে। আমাদের অভ্যর্থনা ডেস্ক খুব শীঘ্রই আপনার ফোনে কল করে বুকিং চূড়ান্ত করার বিষয়টি নিয়ে আলাপ করবেন।"
                    : "Your room inquiry is registered. A representative from our desk will dial your phone number shortly to verify details and complete booking."}
                </p>

                <div className="border-t border-[#047857]/30 my-4 pt-4 space-y-2.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-emerald-300">{lang === "bn" ? "অতিথির নাম:" : "Guest Name:"}</span>
                    <span className="font-semibold">{latestVoucher.guestName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-emerald-300">{lang === "bn" ? "ফোন নাম্বার:" : "Mobile Contact:"}</span>
                    <span className="font-semibold font-mono">{latestVoucher.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-emerald-300">{lang === "bn" ? "চেক-ইন:" : "Arrival:"}</span>
                    <span className="font-semibold font-mono">{latestVoucher.checkInDate} (দুপুর ১২:০০)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-emerald-300">{lang === "bn" ? "চেক-আউট:" : "Departure:"}</span>
                    <span className="font-semibold font-mono">{latestVoucher.checkOutDate} (সকাল ১১:০০)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-emerald-300">{lang === "bn" ? "নম্বর অব গেস্ট:" : "Guest Count:"}</span>
                    <span className="font-semibold">{latestVoucher.guestsCount} {lang === "bn" ? "জন" : "person(s)"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-emerald-300">{lang === "bn" ? "বিশেষ অনুরোধ:" : "Special Requests:"}</span>
                    <span className="font-light truncate max-w-[200px]">{latestVoucher.specialRequests}</span>
                  </div>
                  <div className="h-px bg-emerald-800/50 my-2" />
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-emerald-300">{lang === "bn" ? "প্রদেয় মূল্য (কাউন্টারে):" : "Payable on Desk:"}</span>
                    <span className="text-lg font-bold font-mono text-emerald-300">৳{latestVoucher.totalPrice}</span>
                  </div>
                </div>

                {/* Direct WhatsApp Confirmation Button */}
                <div className="pt-2">
                  <a
                    href={`https://wa.me/8801304964077?text=${encodeURIComponent(
                      lang === "bn"
                        ? `আসসালামু আলাইকুম, আমি দুবাই গেস্ট হাউসে একটি রুম বুকিং রিকোয়েস্ট করেছি।\nরেফারেন্স: ${latestVoucher.referenceNumber}\nনাম: ${latestVoucher.guestName}\nফোন: ${latestVoucher.phone}\nচেক-ইন: ${latestVoucher.checkInDate}\nচেক-আউট: ${latestVoucher.checkOutDate}\nমোট মূল্য: ৳${latestVoucher.totalPrice}`
                        : `Hello Dubai Guest House, I submitted a room booking inquiry.\nRef: ${latestVoucher.referenceNumber}\nName: ${latestVoucher.guestName}\nPhone: ${latestVoucher.phone}\nCheck-in: ${latestVoucher.checkInDate}\nCheck-out: ${latestVoucher.checkOutDate}\nTotal: BDT ${latestVoucher.totalPrice}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-xs md:text-sm transition-colors shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>{lang === "bn" ? "হোয়াটসঅ্যাপে বুকিং নিশ্চিত করুন (শুভ - সুপারভাইজার)" : "Confirm Booking via WhatsApp (Shuvo - Supervisor)"}</span>
                  </a>
                </div>

                <div className="text-center">
                  <button 
                    onClick={() => setLatestVoucher(null)}
                    id="voucher-dismiss-btn"
                    className="text-stone-300 hover:text-white underline text-[11px] font-sans/medium cursor-pointer"
                  >
                    {lang === "bn" ? "নতুন বুকিং করতে রিসিট বন্ধ করুন" : "Close receipt to place another booking"}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-[#FAF8F5] border border-[#E7DDCB] p-5 rounded-2xl flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-[#FAF1E3] rounded-full flex items-center justify-center text-amber-700 mb-3.5">
                <Gift className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-base font-semibold text-stone-900 mb-1.5">
                {lang === "bn" ? "অগ্রিম জমা ছাড়াই বুকিংয়ের নিশ্চয়তা" : "Risk-free reservation"}
              </h4>
              <p className="text-gray-500 text-xs leading-relaxed max-w-xs">
                {lang === "bn"
                  ? "দুবাই গেস্ট হাউসে কোনো অগ্রিম ফি নেই, সরাসরি রিসেপশন ডেস্কে এসে বুকিংয়ের অর্থ পরিশোধ করে চেক-ইন করতে পারেন।"
                  : "We believe in trust. No online payments needed, finalize details on the phone, and pay during checking in at Savar."}
              </p>
            </div>
          )}

          {/* Past Inquiries list */}
          <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-serif text-sm md:text-base font-semibold text-stone-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-stone-500" />
                {lang === "bn" ? "আপনার বুকিং রেকর্ডস সমূহ" : "Your Local Booking Records"}
              </h4>
              <span className="text-[10px] bg-stone-100 text-stone-600 px-2 py-0.5 rounded-full font-mono">
                {savedInquiries.length}
              </span>
            </div>

            {savedInquiries.length === 0 ? (
              <div className="text-center py-6 text-xs text-gray-400">
                {lang === "bn" ? "কোনো সংরক্ষণের রেকর্ড পাওয়া যায়নি।" : "No bookings submitted yet in this device."}
              </div>
            ) : (
              <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                {savedInquiries.map((inq) => {
                  const roomObj = dubaiRooms.find((r) => r.id === inq.roomId);
                  return (
                    <div key={inq.id} className="border border-stone-100 rounded-xl p-3 bg-[#FCFBF8] flex justify-between items-start gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10.5px] font-bold text-amber-800">
                            {inq.referenceNumber}
                          </span>
                          <span className="text-[9.5px] text-gray-400">{inq.createdAt}</span>
                        </div>
                        <p className="text-xs font-semibold text-stone-900 truncate mt-1">
                          {lang === "bn" ? roomObj?.nameBn : roomObj?.nameEn}
                        </p>
                        <div className="flex gap-2 items-center mt-1 text-[10.5px] text-gray-500 font-mono">
                          <span>{inq.calculatedNights} {lang === "bn" ? "রাত" : "night(s)"}</span>
                          <span>•</span>
                          <span>৳{inq.totalPrice}</span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end justify-between self-stretch">
                        <button
                          onClick={() => deleteInquiry(inq.id)}
                          id={`del-inq-btn-${inq.id}`}
                          className="text-stone-400 hover:text-red-600 p-1 rounded-sm transition duration-150 cursor-pointer"
                          aria-label="Remove reservation history"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setLatestVoucher(inq)}
                          id={`view-inq-voucher-${inq.id}`}
                          className="bg-[#FAF1E3] text-[#854D0E] hover:bg-[#F3ECE0] border border-[#E7DDCB] text-[9.5px] px-2 py-0.5 rounded-md font-medium mt-1 cursor-pointer"
                        >
                          {lang === "bn" ? "রসিদ দেখুন" : "Voucher"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
