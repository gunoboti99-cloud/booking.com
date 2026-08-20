/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Camera, MapPin, ExternalLink, Image as ImageIcon, X, Sparkles, Layers, ChevronRight } from "lucide-react";
import { GalleryImage } from "../types";
import { dubaiGalleryImages, FACEBOOK_PAGE_URL, GOOGLE_MAPS_LOCATION_URL } from "../data";

interface PhotoGallerySectionProps {
  lang: "bn" | "en";
}

export default function PhotoGallerySection({ lang }: PhotoGallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxImage, setLightboxImage] = useState<GalleryImage | null>(null);

  const filteredImages = activeCategory === "all" 
    ? dubaiGalleryImages 
    : dubaiGalleryImages.filter(img => img.category === activeCategory);

  const categories = [
    { id: "all", labelBn: "সব ছবি", labelEn: "All Photos" },
    { id: "google_maps", labelBn: "গুগল ম্যাপ ফটো", labelEn: "Google Maps" },
    { id: "rooms", labelBn: "রুম ভিউ", labelEn: "Rooms" },
    { id: "reception", labelBn: "রিসেপশন ও লবি", labelEn: "Lobby & Reception" },
    { id: "savar_spots", labelBn: "সাভার এরিয়া স্পট", labelEn: "Savar Spots" },
  ];

  return (
    <section id="photo-gallery-section" className="scroll-mt-24 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-amber-950 text-stone-100 rounded-3xl p-6 md:p-10 shadow-lg border border-amber-900/30 relative overflow-hidden">
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-amber-400/15 border border-amber-400/30 px-3 py-1 rounded-full text-amber-300 font-semibold text-xs uppercase tracking-wider">
              <Camera className="w-3.5 h-3.5" />
              <span>{lang === "bn" ? "অফিসিয়াল ফটো গ্যালারি" : "Official Photo Gallery"}</span>
            </div>
            
            <h2 className="font-serif text-2xl md:text-4xl font-bold tracking-tight text-white">
              {lang === "bn" ? "গুগল ম্যাপ ও গেস্ট হাউসের বাস্তব ছবি গ্যালারি" : "Real Google Maps & Guest House Gallery"}
            </h2>
            
            <p className="text-stone-300 text-xs md:text-sm leading-relaxed">
              {lang === "bn" 
                ? "আমাদের 'Dubai Guest House'-এর বাস্তব কক্ষ, গুগল ম্যাপে যুক্ত ছবি, রিসেপশন ও সাভার বাসস্ট্যান্ড মোড়ের আশপাশের আকর্ষণীয় স্থানের স্থিরচিত্র। এছাড়া লাইভ ফটো পেতে আমাদের অফিসিয়াল ফেসবুক পেজে যুক্ত থাকুন।"
                : "Explore authentic photos of Dubai Guest House, verified images added on Google Maps, reception lobby, and famous landmarks around Savar Bus Stand."}
            </p>
          </div>

          {/* Social & Google Maps Links Action Buttons */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            {/* Facebook Page Button */}
            <a
              href={FACEBOOK_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-[#1877F2] hover:bg-[#166fe5] text-white font-medium text-xs md:text-sm px-5 py-3 rounded-xl shadow-md transition-all duration-200 cursor-pointer group"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span>{lang === "bn" ? "অফিসিয়াল ফেসবুক পেজ" : "Official Facebook Page"}</span>
              <ExternalLink className="w-3.5 h-3.5 text-blue-200 group-hover:translate-x-0.5 transition-transform" />
            </a>

            {/* Google Maps View All Photos Button */}
            <a
              href={GOOGLE_MAPS_LOCATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold text-xs md:text-sm px-5 py-3 rounded-xl shadow-md transition-all duration-200 cursor-pointer group"
            >
              <MapPin className="w-4 h-4 text-stone-900" />
              <span>{lang === "bn" ? "গুগল ম্যাপে সব ছবি দেখুন" : "View on Google Maps"}</span>
              <ChevronRight className="w-3.5 h-3.5 text-stone-900 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      {/* Gallery Filter Tabs */}
      <div className="flex items-center justify-between gap-4 border-b border-[#E7DDCB] pb-4 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition duration-200 whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                activeCategory === cat.id
                  ? "bg-[#B45309] text-white shadow-xs font-semibold"
                  : "bg-white border border-[#E7DDCB] text-stone-700 hover:bg-amber-50/50"
              }`}
            >
              <span>{lang === "bn" ? cat.labelBn : cat.labelEn}</span>
              {activeCategory === cat.id && (
                <span className="w-1.5 h-1.5 rounded-full bg-amber-200 animate-ping" />
              )}
            </button>
          ))}
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-stone-500 text-xs font-mono">
          <ImageIcon className="w-3.5 h-3.5 text-amber-600" />
          <span>{filteredImages.length} {lang === "bn" ? "টি ছবি" : "Photos"}</span>
        </div>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filteredImages.map((img) => (
          <div
            key={img.id}
            onClick={() => setLightboxImage(img)}
            className="group relative bg-white rounded-2xl overflow-hidden border border-[#E7DDCB] shadow-2xs hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col"
          >
            {/* Image Container */}
            <div className="relative h-52 w-full overflow-hidden bg-stone-100">
              <img
                src={img.imageUrl}
                alt={lang === "bn" ? img.titleBn : img.titleEn}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

              {/* Tag Badge */}
              <div className="absolute top-3 left-3">
                <span className="bg-stone-900/80 backdrop-blur-md text-amber-400 text-[10px] font-semibold px-2.5 py-1 rounded-full border border-stone-700/60 uppercase tracking-wider">
                  {lang === "bn" ? img.categoryNameBn : img.categoryNameEn}
                </span>
              </div>

              {/* View Overlay Icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                <span className="bg-amber-500/90 text-stone-950 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5" />
                  <span>{lang === "bn" ? "বড় করে দেখুন" : "Enlarge"}</span>
                </span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-4 flex-1 flex flex-col justify-between space-y-2 bg-white">
              <h3 className="font-serif text-sm font-bold text-stone-900 group-hover:text-amber-800 transition line-clamp-2">
                {lang === "bn" ? img.titleBn : img.titleEn}
              </h3>

              <div className="flex items-center justify-between text-[11px] text-stone-500 pt-1 border-t border-stone-100">
                <span className="flex items-center gap-1 text-stone-600 font-medium">
                  <Sparkles className="w-3 h-3 text-amber-600" />
                  {lang === "bn" ? img.sourceLabelBn : img.sourceLabelEn}
                </span>
                
                {img.locationLink && (
                  <span className="text-amber-700 font-semibold hover:underline flex items-center gap-0.5">
                    <MapPin className="w-3 h-3 text-amber-600" />
                    <span>{lang === "bn" ? "ম্যাপ" : "Map"}</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8 animate-fade-in">
          <div className="relative bg-stone-900 border border-stone-800 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
            
            {/* Modal Header */}
            <div className="p-4 px-6 border-b border-stone-800 flex items-center justify-between bg-stone-950/60">
              <div className="flex items-center gap-2">
                <span className="bg-amber-500/20 text-amber-400 text-xs font-semibold px-3 py-1 rounded-full border border-amber-500/30">
                  {lang === "bn" ? lightboxImage.categoryNameBn : lightboxImage.categoryNameEn}
                </span>
                <span className="text-stone-400 text-xs">
                  {lang === "bn" ? lightboxImage.sourceLabelBn : lightboxImage.sourceLabelEn}
                </span>
              </div>

              <button
                onClick={() => setLightboxImage(null)}
                className="text-stone-400 hover:text-white bg-stone-800 hover:bg-stone-700 p-2 rounded-full transition cursor-pointer"
                aria-label="Close photo preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Image Body */}
            <div className="relative flex-1 bg-black flex items-center justify-center p-2 min-h-[300px] md:min-h-[480px] overflow-hidden">
              <img
                src={lightboxImage.imageUrl}
                alt={lang === "bn" ? lightboxImage.titleBn : lightboxImage.titleEn}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-lg"
              />
            </div>

            {/* Modal Footer Bar */}
            <div className="p-4 px-6 bg-stone-950 border-t border-stone-800 flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-base md:text-lg font-bold text-stone-100">
                  {lang === "bn" ? lightboxImage.titleBn : lightboxImage.titleEn}
                </h3>
                <p className="text-stone-400 text-xs mt-0.5">
                  {lang === "bn" 
                    ? "দুবাই গেস্ট হাউস সাভার বাসস্ট্যান্ড মোড়ে অবস্থিত।" 
                    : "Dubai Guest House, located at Savar Bus Stand Crossing, Savar, Dhaka."}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={FACEBOOK_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#1877F2] hover:bg-[#166fe5] text-white text-xs px-4 py-2 rounded-xl font-medium flex items-center gap-1.5 transition cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <span>{lang === "bn" ? "ফেসবুক পেজ" : "Facebook Page"}</span>
                </a>

                <a
                  href={GOOGLE_MAPS_LOCATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5 text-stone-950" />
                  <span>{lang === "bn" ? "গুগল ম্যাপ" : "Google Maps"}</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
