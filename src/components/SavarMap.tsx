/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { MapPin, Compass, Car, Navigation, Star, ExternalLink } from "lucide-react";

interface SavarMapProps {
  lang: "bn" | "en";
}

interface MapTargetPoint {
  id: string;
  nameBn: string;
  nameEn: string;
  x: number; // percentage width
  y: number; // percentage height
  type: "guide" | "hotel" | "poi";
  timeBn: string;
  timeEn: string;
  detailBn: string;
  detailEn: string;
}

export default function SavarMap({ lang }: SavarMapProps) {
  const [selectedPoint, setSelectedPoint] = useState<string>("hotel");

  const mapPoints: MapTargetPoint[] = [
    {
      id: "hotel",
      nameBn: "দুবাই গেস্ট হাউস (Savar)",
      nameEn: "Dubai Guest House",
      x: 48,
      y: 52,
      type: "hotel",
      timeBn: "প্রধান কেন্দ্র",
      timeEn: "Central Hub",
      detailBn: "সাভার বাসস্ট্যান্ড, ক্যাপ্টেন সামাদ টাওয়ার, লিফট-৫। ঢাকা-আরিচা মহাসড়কের সাথে অত্যন্ত সুবিধাজনক এবং নিরাপদ অবস্থান।",
      detailEn: "Located at Savar Bus Stand, Captain Samad Tower, Lift-5. Convenient transit along the Dhaka-Aricha Highway."
    },
    {
      id: "sriti-shoudho",
      nameBn: "জাতীয় স্মৃতিসৌধ",
      nameEn: "National Martyrs' Memorial",
      x: 25,
      y: 20,
      type: "poi",
      timeBn: "রিকশায় ৭ মিনিট (৩.৫ কিমি)",
      timeEn: "7 mins ride (3.5 km)",
      detailBn: "আমাদের মহান বীরদের রক্তক্ষয়ী অবদানের প্রতীক স্মৃতিস্তম্ভ। এর বিশাল মাঠ ও জলাশয় অত্যন্ত প্রশান্তিময়।",
      detailEn: "The nationwide historic war memorial monument of Bangladesh, featuring scenic lakes and red-brick architecture."
    },
    {
      id: "ju-campus",
      nameBn: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয়",
      nameEn: "Jahangirnagar University",
      x: 65,
      y: 38,
      type: "poi",
      timeBn: "রিকশায় ৫ মিনিট (২.০ কিমি)",
      timeEn: "5 mins ride (2.0 km)",
      detailBn: "গাছপালা ঘেরা বাংলাদেশের একমাত্র আবাসিক বিশ্ববিদ্যালয়। শীতকালে পরিযায়ী পাখি এবং লাল পদ্মের ঝিল এখানে অতুলনীয় সৌন্দর্য যোগ করে।",
      detailEn: "The lush green residential varsity, highly famous for red water lily lakes and hundreds of thousands of winter migratory birds."
    },
    {
      id: "savar-bus-stand",
      nameBn: "সাভার বাজার বাস স্ট্যান্ড",
      nameEn: "Savar Bazar Bus Stand",
      x: 35,
      y: 75,
      type: "poi",
      timeBn: "মহাসড়ক দিয়ে ৮ মিনিট",
      timeEn: "8 mins via Highway",
      detailBn: "সাভারের মূল বাণিজ্যিক কেন্দ্র এবং বাস স্টেশন। এখান থেকে ঢাকা বা যেকোনো জেলায় যাতায়াতের জন্য দূরপাল্লার পরিবহনের চমৎকার সুবিধা।",
      detailEn: "Savar's main shopping/commercial center. Abundant transit options connecting easily to Dhaka-Metro and northern districts."
    },
    {
      id: "cepz",
      nameBn: "ঢাকা ইপিজেড (DEPZ)",
      nameEn: "Dhaka EPZ",
      x: 80,
      y: 15,
      type: "poi",
      timeBn: "গাড়িতে ২০ মিনিট (১২ কিমি)",
      timeEn: "20 mins drive (12 km)",
      detailBn: "কর্পোরেট কর্মকর্তা ও বিদেশী মেহমানদের যাতায়াতের জন্য অন্যতম প্রধান শিল্প জোন। আমাদের সুইট থেকে সরাসরি দ্রুত যাতায়াত পথ রয়েছে।",
      detailEn: "Major industrial export zone. Highly frequented by corporate leaders and international project executives."
    }
  ];

  const currentPoint = mapPoints.find((p) => p.id === selectedPoint) || mapPoints[0];

  return (
    <div className="bg-[#FAF8F5] border border-[#E7DDCB] rounded-2xl p-6 md:p-8" id="savar-map-section">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Map Legend / Info panel */}
        <div className="w-full lg:w-5/12 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#F3ECE0] text-[#854D0E] font-medium text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-3">
              <Compass className="w-3 px-0 h-3" />
              {lang === "bn" ? "আশেপাশের মানচিত্র" : "Interactive Guide & Transit map"}
            </div>
            
            <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#1C1917] leading-tight mb-4">
              {lang === "bn"
                ? "আমাদের সাভারের অবস্থান জানুন"
                : "Explore our Premium Savar Location"}
            </h3>
            
            <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
              {lang === "bn"
                ? "দুবাই গেস্ট হাউসের চারপাশ অত্যন্ত মনোরম ও কোলাহলমুক্ত। সাভারের বিখ্যাত সব পর্যটন কেন্দ্র এবং শিক্ষা প্রতিষ্ঠানের হৃদপিণ্ডে আমাদের অবস্থান।"
                : "Dubai Guest House features an peaceful setting at Savar, close to major landmarks. Explore local transit times from our coordinates."}
            </p>

            {/* Selector list of places */}
            <div className="space-y-2 mb-6">
              {mapPoints.map((point) => (
                <button
                  key={point.id}
                  onClick={() => setSelectedPoint(point.id)}
                  id={`map-btn-${point.id}`}
                  className={`w-full flex items-center justify-between text-left p-3 rounded-xl transition duration-200 border ${
                    selectedPoint === point.id
                      ? "bg-[#FAF1E3] border-[#D97706] text-[#78350F] shadow-sm font-medium"
                      : "bg-white border-gray-100 text-gray-700 hover:bg-[#FDFCF9] hover:border-gray-200"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        point.id === "hotel"
                          ? "bg-amber-600 animate-pulse"
                          : "bg-stone-400"
                      }`}
                    />
                    <span className="text-sm">
                      {lang === "bn" ? point.nameBn : point.nameEn}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 font-mono">
                    {lang === "bn" ? point.timeBn : point.timeEn}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Highlight card for current point */}
          <div className="bg-white border border-[#E7DDCB] p-5 rounded-xl shadow-xs">
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg ${currentPoint.id === "hotel" ? "bg-amber-100 text-amber-700" : "bg-stone-100 text-stone-600"}`}>
                <MapPin className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-stone-900 text-base">
                    {lang === "bn" ? currentPoint.nameBn : currentPoint.nameEn}
                  </h4>
                  {currentPoint.id === "hotel" && (
                    <span className="bg-amber-700 text-white text-[10px] px-2 py-0.5 rounded-full font-sans">
                      {lang === "bn" ? "আমরা এখানে" : "We are here"}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-amber-800 font-medium mb-2 uppercase tracking-wide">
                  <Car className="w-3.5 h-3.5" />
                  <span>{lang === "bn" ? currentPoint.timeBn : currentPoint.timeEn}</span>
                </div>
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-3">
                  {lang === "bn" ? currentPoint.detailBn : currentPoint.detailEn}
                </p>

                <a
                  href="https://share.google/6YEqN8H1nuFaoNcie"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#B45309] hover:bg-[#92400E] text-white text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-colors shadow-2xs"
                >
                  <MapPin className="w-3.5 h-3.5 text-amber-300" />
                  <span>{lang === "bn" ? "গুগল ম্যাপে সঠিক লোকেশন দেখুন" : "View Exact Location on Google Maps"}</span>
                  <ExternalLink className="w-3 h-3 text-amber-200" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Scaled Interactive Blueprint/SVG Map vector design */}
        <div className="w-full lg:w-7/12 flex items-center justify-center relative">
          <div className="w-full aspect-[4/3] bg-stone-950 border-2 border-[#E7DDCB] rounded-2xl overflow-hidden relative shadow-md">
            
            {/* Ambient Background Grid and stylized pathways */}
            <div className="absolute inset-0 bg-[#0F0E0D] opacity-95 flex items-center justify-center overflow-hidden">
              {/* Grid background lines */}
              <div className="absolute inset-0 pointer-events-none opacity-20" 
                   style={{backgroundImage: `radial-gradient(#854D0E 1px, transparent 1px)`, backgroundSize: "24px 24px"}} />
              
              {/* Styled rivers and roads drawn as SVGs for responsiveness */}
              <svg className="absolute inset-0 w-full h-full text-stone-800" xmlns="http://www.w3.org/2000/svg">
                {/* Turag / Bangshi branches representation line */}
                <path d="M 0,20 Q 200,60 400,20 T 800,10" fill="none" stroke="#1E293B" strokeWidth="24" opacity="0.4" />
                <path d="M 120,400 Q 300,250 490,400 T 800,320" fill="none" stroke="#1E293B" strokeWidth="18" opacity="0.4" />
                
                {/* Dhaka-Aricha Highway central route */}
                <path d="M 100,50 L 300,280 L 485,390 L 515,410 L 800,600" fill="none" stroke="#451A03" strokeWidth="5" strokeDasharray="6,4" opacity="0.8" />
                <path d="M 100,50 L 300,280 L 485,390 L 515,410 L 800,600" fill="none" stroke="#CA8A04" strokeWidth="1" opacity="0.9" />
                
                {/* Nabinagar-Chandra road branch */}
                <path d="M 300,280 L 700,50" fill="none" stroke="#292524" strokeWidth="4" opacity="0.7" />
                
                {/* Text routes decoration in mono */}
                <text x="110" y="80" fill="#CA8A04" className="font-mono text-[9px] uppercase tracking-wider font-light" opacity="0.6">
                  {lang === "bn" ? "← আরিচা মুখী হাইওয়ে" : "← towards Aricha / Memorial"}
                </text>
                <text x="650" y="520" fill="#CA8A04" className="font-mono text-[9px] uppercase tracking-wider font-light" opacity="0.6">
                  {lang === "bn" ? "গাবতলী / ঢাকা মুখী হাইওয়ে →" : "towards Aminbazar / Dhaka →"}
                </text>
                <text x="590" y="110" fill="#78716C" className="font-mono text-[9px] uppercase tracking-wider font-light" opacity="0.5">
                  {lang === "bn" ? "এয়ারপোর্ট বাইপাস রোড ↑" : "to DEPZ / Airport Bypass ↑"}
                </text>
              </svg>

              {/* Glowing decorative rings around hotel location */}
              <div className="absolute" style={{ left: "48%", top: "52%", transform: "translate(-50%, -50%)" }}>
                <div className="w-24 h-24 bg-amber-500/10 rounded-full border border-amber-500/20 animate-ping duration-3000 pointer-events-none" />
                <div className="w-12 h-12 bg-amber-500/15 rounded-full border border-amber-500/30 absolute left-6 top-6 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Clickable Map Pins on top */}
            {mapPoints.map((point) => {
              const isSelected = selectedPoint === point.id;
              const isHotel = point.id === "hotel";
              
              return (
                <button
                  key={point.id}
                  onClick={() => setSelectedPoint(point.id)}
                  id={`map-pin-${point.id}`}
                  className="absolute cursor-pointer -translate-x-1/2 -translate-y-1/2 group transition-all duration-300"
                  style={{ left: `${point.x}%`, top: `${point.y}%` }}
                >
                  {/* Tooltip on hovering or selected */}
                  <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-[#1C1917] border border-amber-500/30 text-white text-[10px] px-2.5 py-1 rounded-md shadow-lg pointer-events-none whitespace-nowrap transition-all duration-200 ${
                    isSelected ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-1 scale-95 group-hover:opacity-100 group-hover:translate-y-0 text-gray-300"
                  }`}>
                    <div className="font-semibold text-amber-400">
                      {lang === "bn" ? point.nameBn : point.nameEn}
                    </div>
                    <div className="text-gray-300 font-mono text-[9px] mt-0.5">
                      {lang === "bn" ? point.timeBn : point.timeEn}
                    </div>
                  </div>

                  {/* Marker Pin */}
                  <div className={`relative flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 ${
                    isHotel 
                      ? "bg-amber-600 text-white shadow-[0_0_15px_rgba(245,158,11,0.5)] border-2 border-amber-300 scale-110" 
                      : isSelected
                        ? "bg-amber-100 text-[#1C1917] border-2 border-amber-500 scale-105"
                        : "bg-[#292524] text-amber-400 border border-amber-500/40 hover:border-amber-400 scale-100"
                  }`}>
                    {isHotel ? (
                      <Star className="w-5 h-5 fill-amber-300 stroke-amber-900" />
                    ) : (
                      <MapPin className="w-4 h-4" />
                    )}
                    
                    {/* Ripple pulse for the hotel coordinator */}
                    {isHotel && (
                      <span className="absolute inset-0 rounded-full border-2 border-amber-500 animate-ping opacity-60" />
                    )}
                  </div>
                </button>
              );
            })}

            {/* Overlay compass dial in top right corner */}
            <div className="absolute top-4 right-4 bg-stone-900/80 border border-stone-800 p-2 rounded-lg flex flex-col items-center gap-1 pointer-events-none">
              <Navigation className="w-4 h-4 text-amber-500 transform rotate-45" />
              <span className="font-mono text-[8px] text-gray-400">N</span>
            </div>

            {/* Quick map helper instruction */}
            <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-xs border border-stone-800 px-3 py-1.5 rounded-md flex items-center gap-2 pointer-events-none">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-flash" />
              <p className="text-[10px] text-gray-300">
                {lang === "bn" ? "মানচিত্রের বিভিন্ন চিহ্নে ক্লিক করে দূরত্ব দেখুন" : "Click on the markers to explore transit routes"}
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
