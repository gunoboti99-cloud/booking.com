/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Room, Amenity, SavarAttraction, FAQItem, Review, GalleryImage } from "./types";

export const FACEBOOK_PAGE_URL = "https://www.facebook.com/p/%F0%9D%97%97%F0%9D%98%82%F0%9D%97%AF%F0%9D%97%AE%F0%9D%97%B6-%F0%9D%97%9A%F0%9D%98%82%F0%9D%97%B2%F0%9D%98%80%F0%9D%98%81-%F0%9D%97%9B%F0%9D%97%BC%F0%9D%98%82%F0%9D%98%80%F0%9D%97%B2-61567527976163/";
export const GOOGLE_MAPS_LOCATION_URL = "https://share.google/6YEqN8H1nuFaoNcie";

export const dubaiRooms: Room[] = [
  {
    id: "ac-room",
    nameBn: "এসি রুম (AC Room)",
    nameEn: "AC Room",
    taglineBn: "শীতাতপ নিয়ন্ত্রিত আধুনিক ও আরামদায়ক কক্ষ",
    taglineEn: "Modern air-conditioned room with premium comforts",
    descriptionBn: "সাভার বাসস্ট্যান্ড সংলগ্ন ক্যাপ্টেন সামাদ টাওয়ারের লিফট-৫ এ অবস্থিত আমাদের প্রিমিয়াম এসি রুম। এতে রয়েছে স্প্লিট এসি, ওয়াই-ফাই, কিং বেড, স্মার্ট এলইডি টিভি, ড্রেসিং টেবিল এবং সংযুক্ত পরিষ্কার আধুনিক ওয়াশরুম।",
    descriptionEn: "Our premium AC room located at Captain Samad Tower (Lift-5), Savar Bus Stand. Fully equipped with split air conditioning, fast Wi-Fi, king bed, smart TV, vanity mirror, and attached modern washroom.",
    pricePerNight: 2400, // in BDT (Night stay rate)
    dayStayAcPrice: 2200,
    nightStayAcPrice: 2400,
    capacity: 2,
    bedTypeBn: "১টি কিং-সাইজ আরামদায়ক বেড",
    bedTypeEn: "1 Comfortable King-Size Bed",
    sizeSft: 320,
    featured: true,
    amenitiesBn: ["স্প্লিট এসি (Air Conditioner)", "ওয়াল মাউন্টেড স্মার্ট টিভি", "হাই-স্পিড ওয়াই-ফাই", "সোফা ও টি টেবিল", "ড্রেসিং মিরর", "২৪ ঘণ্টা গরম পানির গিজার"],
    amenitiesEn: ["Split Air Conditioner", "Wall-mounted Smart TV", "High-Speed Wi-Fi", "Sofa & Tea Table", "Dressing Mirror", "24/7 Geyser & Room Service"],
    imageUrl: "/src/assets/images/green_deluxe_room_1785617793577.jpg",
    category: "deluxe"
  },
  {
    id: "non-ac-room",
    nameBn: "নন-এসি রুম (Non-AC Room)",
    nameEn: "Non-AC Room",
    taglineBn: "সাশ্রয়ী মূল্যে নিরবচ্ছিন্ন আলো-বাতাসপূর্ণ পরিচ্ছন্ন রুম",
    taglineEn: "Budget-friendly, airy & pristine comfortable room",
    descriptionBn: "কম খরচে সাভারে মানসম্মত থাকার জন্য আমাদের নন-এসি রুম সেরা। উচ্চগতির ফ্যান, হাই-স্পিড ওয়াই-ফাই, পরিষ্কার বেড, টিভি এবং আধুনিক পরিচ্ছন্ন ওয়াশরুমসহ শান্ত ও নিরাপদ পরিবেশ।",
    descriptionEn: "The best budget-friendly room option in Savar Bus Stand. Features high-speed ceiling fan, fast Wi-Fi, clean king bed, TV, and pristine attached washroom in a secure environment.",
    pricePerNight: 1600, // in BDT (Night stay rate)
    dayStayNonAcPrice: 1500,
    nightStayNonAcPrice: 1600,
    capacity: 2,
    bedTypeBn: "১টি কিং-সাইজ ডাবল বেড",
    bedTypeEn: "1 King-Size Double Bed",
    sizeSft: 300,
    featured: true,
    amenitiesBn: ["উচ্চগতির সিলিং ফ্যান", "স্মার্ট এলইডি টিভি", "হাই-স্পিড ওয়াই-ফাই", "টি টেবিল ও চেয়ার", "ড্রেসিং টেবিল", "২৪ ঘণ্টা ওয়াশরুম সার্ভিস"],
    amenitiesEn: ["High-speed Ceiling Fan", "Smart LED TV", "High-Speed Wi-Fi", "Tea Table & Chair", "Dressing Table", "24/7 Room Service"],
    imageUrl: "/src/assets/images/upscaled_non_ac_room_1785621142308.jpg",
    category: "deluxe"
  }
];

export const dubaiAmenities: Amenity[] = [
  {
    id: "wifi",
    nameBn: "হাই-স্পিড ওয়াই-ফাই",
    nameEn: "High-Speed Wi-Fi",
    iconName: "Wifi",
    descriptionBn: "আমাদের পুরো গেস্ট হাউস জুড়েই রয়েছে চমৎকার গতিসম্পন্ন ব্রডব্যান্ড ইন্টারনেট সুবিধা।",
    descriptionEn: "Seamless high-speed broadband connection accessible throughout the entire guest house."
  },
  {
    id: "power",
    nameBn: "২৪/৭ নিরবচ্ছিন্ন বিদ্যুৎ",
    nameEn: "24/7 Uninterrupted Power",
    iconName: "Zap",
    descriptionBn: "ডিউটি ব্যাকআপ জেনারেটর রয়েছে, তাই লোডশেডিংয়ের কোনো ভয় নেই।",
    descriptionEn: "Heavy-duty auto-switch silent generators ensure persistent cooling and absolute power."
  },
  {
    id: "breakfast",
    nameBn: "শাহী বুফে প্রাতরাশ",
    nameEn: "Royal Buffet Breakfast",
    iconName: "Utensils",
    descriptionBn: "শীঘ্রই চালু হতে যাচ্ছে সুস্বাদু দেশি ও বিদেশি বুফে প্রাতরাশের আভিজাত্য সুবিধা।",
    descriptionEn: "Coming soon: Fresh and flavorful royal buffet breakfast spread featuring deshi and western favorites.",
    comingSoon: true
  },
  {
    id: "security",
    nameBn: "আইপি ক্যামেরা ও ২৪ ঘণ্টার গার্ড",
    nameEn: "24/7 Security & CCTV",
    iconName: "Shield",
    descriptionBn: "সিসিটিভি এবং আমাদের বিশ্বস্ত নিজস্ব সিকিউরিটি টিম দ্বারা সুরক্ষিত আবাসন।",
    descriptionEn: "Monitored surrounding surveillance and highly professional, armed security staff."
  },
  {
    id: "laundry",
    nameBn: "লন্ড্রি ও ড্রাই ক্লিনিং",
    nameEn: "Laundry & Dry Cleaning",
    iconName: "Shirt",
    descriptionBn: "অতিথিদের পোশাক দ্রুত সময়ে লন্ড্রি ও ইস্ত্রি করার ব্যবস্থা শীঘ্রই চালু হচ্ছে।",
    descriptionEn: "Coming soon: Express dry washing and professional clothing pressing delivered right to your suite.",
    comingSoon: true
  },
  {
    id: "shuttle",
    nameBn: "এয়ারপোর্ট পিক অ্যান্ড ড্রপ",
    nameEn: "Airport Shuttle Service",
    iconName: "Car",
    descriptionBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর থেকে সহজে আসা-যাওয়ার জন্য প্রিমিয়াম লাক্সারি কার সার্ভিস।",
    descriptionEn: "Hassle-free airport pick-up and drop facilitation with modern private sedans."
  }
];

export const savarAttractions: SavarAttraction[] = [
  {
    id: "sriti-shoudho",
    nameBn: "জাতীয় স্মৃতিসৌধ",
    nameEn: "National Martyrs' Memorial",
    distanceBn: "৩.৫ কি.মি. (৭ মিনিটি দূরত্ব)",
    distanceEn: "3.5 km (7 mins drive)",
    descriptionBn: "বাংলাদেশের স্বাধীনতা যুদ্ধের বীর শহীদদের স্মরণে নির্মিত এ স্মৃতিস্তম্ভ। এর চারপাশের শান্ত বাগান এবং কৃত্রিম হ্রদ দেখার মতো সুন্দর।",
    descriptionEn: "The national monument of Bangladesh, built in honor of the martyrs of the Liberation War. Surrounded by majestic lakes and red-brick structures."
  },
  {
    id: "ju-campus",
    nameBn: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয় ক্যাম্পাস",
    nameEn: "Jahangirnagar University Campus",
    distanceBn: "২.০ কি.মি. (৫ মিনিটি দূরত্ব)",
    distanceEn: "2.0 km (5 mins drive)",
    descriptionBn: "সবুজ অরণ্য এবং পরিযায়ী পাখির জন্য বিখ্যাত। শীতে এখানকার লাল শাপলার ঝিলগুলো চমৎকার আভা তৈরি করে।",
    descriptionEn: "Famous for its vibrant greenery and migratory birds. During winter, its natural lakes get filled with beautiful red water lilies."
  },
  {
    id: "fantasy-kingdom",
    nameBn: "ফ্যান্টাসি কিংডম থিম পার্ক",
    nameEn: "Fantasy Kingdom Theme Park",
    distanceBn: "৫.৮ কি.মি. (১২ মিনিটি দূরত্ব)",
    distanceEn: "5.8 km (12 mins drive)",
    descriptionBn: "পরিবার ও শিশুদের বিনোদনের জন্য বাংলাদেশের বৃহত্তম ওয়াটার এবং রাইড থিম পার্কগুলোর অন্যতম।",
    descriptionEn: "One of the largest amusement and water parks in Bangladesh, ideal for family leisure and children's amusement."
  }
];

export const customerReviews: Review[] = [
  {
    id: "rev-1",
    authorBn: "এনামুল হক চৌধুরী",
    authorEn: "Enamul Hoque Chowdhury",
    rating: 5,
    commentBn: "সাভার এরিয়াতে এত সুন্দর এবং আন্তর্জাতিক মানের গেস্ট হাউস সত্যিই প্রশংসার দাবিদার। সার্ভিস অসাধারণ ছিল এবং সাভার বাস স্ট্যান্ড থেকে কাছে হওয়াতে যাতায়াত খুবই সহজ ছিল।",
    commentEn: "Such a beautiful, international-standard guest house in Savar area is highly commendable. Service was top-notch and access from Savar Bus Stand was quick.",
    dateBn: "১৫ মে, ২০২৬",
    dateEn: "May 15, 2026",
    roleBn: "কর্পোরেট ডিরেক্টর",
    roleEn: "Corporate Director"
  },
  {
    id: "rev-2",
    authorBn: "ডা. সুমাইয়া ইসলাম",
    authorEn: "Dr. Sumaiya Islam",
    rating: 5,
    commentBn: "আমি জাবি (জাহাঙ্গীরনগর বিশ্ববিদ্যালয়)-তে একটি সেমিনারে এসেছিলাম। ৩ দিন দুবাই গেস্ট হাউসে ছিলাম। এর রুমগুলো অনেক পরিষ্কার এবং ওয়াশরুমগুলো খুবই প্রিমিয়াম ছিল। সকালের বুফে ব্রেকফাস্ট এক কথায় চমৎকার!",
    commentEn: "Stayed here for 3 days during an international conference at JU. Rooms were pristine and bathrooms were extremely luxurious. The breakfast buffet was simply splendid!",
    dateBn: "১২ এপ্রিল, ২০২৬",
    dateEn: "April 12, 2026",
    roleBn: "মেডিকেল অফিসার",
    roleEn: "Medical Officer"
  },
  {
    id: "rev-3",
    authorBn: "হাসিবুল হাসান রাজিব",
    authorEn: "Hasibul Hasan Rajib",
    rating: 5,
    commentBn: "পরিবার নিয়ে জাতীয় স্মৃতিসৌধ দেখার জন্য এসেছিলাম। আমাদের ফ্যামিলি সুইটে রুম সার্ভিস ছিল এবং নিরাপত্তার পরিবেশ নিখুঁত ছিল। ফ্যামিলি ভ্রমণের জন্য এটি সাভারে সেরা স্থান।",
    commentEn: "We visited Savar to see National Monument with family. Our Family Suite experience was awesome, very secure environment. The absolute best place for family trips in Savar.",
    dateBn: "৩০ মার্চ, ২০২৬",
    dateEn: "March 30, 2026",
    roleBn: "ব্যবসায়ী",
    roleEn: "Business Owner"
  }
];

export const dubaiFaqs: FAQItem[] = [
  {
    id: "faq-1",
    questionBn: "দুবাই গেস্ট হাউসের রুমের ভাড়া এবং চেক-ইন/চেক-আউটের সময়সূচি কী?",
    questionEn: "What are the room stay rates and check-in/check-out timing schedules?",
    answerBn: "আমরা সাভারে সবচেয়ে নমনীয় এবং সাশ্রয়ী ফ্ল্যাক্সিবল স্টে প্যাকেজ দিয়ে থাকি:\n• ২৪ ঘণ্টা যেকোনো সময় চেক-ইন (Check-in Any Time)\n• চেক-আউট সময়সূচি: সকাল ৮:০০ টা থেকে রাত ৮:০০ টা (Check-out 8 AM to 8 PM)\n• ডে স্টে (১২ ঘণ্টা): নন-এসি ৳১,৫০০ | এসি ৳২,২০০\n• নাইট স্টে (রাত্রীযাপন): নন-এসি ৳১,৬০০ | এসি ৳২,৪০০\nসরাসরি রুম বুকিং হটলাইন: 01304-964077 - শুভ (সুপারভাইজার)।",
    answerEn: "We offer maximum flexibility and budget-friendly stay packages in Savar:\n• Check-in: Any time 24/7 (Check-in Any Time)\n• Check-out Schedule: 8:00 AM to 8:00 PM\n• Day Stay (12 Hours): Non-AC BDT 1,500 | AC BDT 2,200\n• Night Stay: Non-AC BDT 1,600 | AC BDT 2,400\nHotline: +8801304-964077 - Shuvo (Supervisor).",
    category: "policy"
  },
  {
    id: "faq-5",
    questionBn: "নন-এসি এবং এসি রুমের ১২ ঘণ্টা ও নাইট স্টে প্যাকেজ খরচ কত?",
    questionEn: "What are the exact rates for Non-AC and AC Day & Night stay packages?",
    answerBn: "আমাদের স্পেশাল ডে ও নাইট প্যাকেজ ফিঙ্গারপ্রিন্ট লকিং ও পরিষ্কার ওয়াশরুমসহ:\n১) ১২ ঘণ্টা ডে স্টে (Day Stay): নন-এসি ৳১,৫০০ এবং এসি ৳২,২০০।\n২) ফুল নাইট স্টে (Night Stay): নন-এসি ৳১,৬০০ এবং এসি ৳২,৪০০।",
    answerEn: "Our special flexible Day & Night tariffs with clean washrooms:\n1) 12 Hours Day Stay: Non-AC BDT 1,500 and AC BDT 2,200.\n2) Night Stay: Non-AC BDT 1,600 and AC BDT 2,400.",
    category: "service"
  },
  {
    id: "faq-2",
    questionBn: "খাবার কি রুম ভাড়ার সাথে পাওয়া যাবে?",
    questionEn: "Is dining available with room booking?",
    answerBn: "সব রুমের সাথেই কম্প্লিমেন্টারি মিনারেল ওয়াটার এবং হাই-স্পিড ওয়াই-ফাই অন্তর্ভুক্ত থাকে। এছাড়া আপনার চাহিদা অনুযায়ী রুম সার্ভিস থেকে চা, কফি ও সুস্বাদু খাবার দ্রুত ক্যাটারিং করা হয়।",
    answerEn: "Complimentary drinking water and high-speed Wi-Fi are included with all room bookings. Fresh tea, coffee, and food are served via room service.",
    category: "service"
  },
  {
    id: "faq-3",
    questionBn: "দুবাই গেস্ট হাউসের সঠিক ঠিকানা ও লোকেশন কী?",
    questionEn: "What is the exact address & location of Dubai Guest House?",
    answerBn: "আমাদের সঠিক ঠিকানা: সাভার বাসস্ট্যান্ড, ক্যাপ্টেন সামাদ টাওয়ার, লিফট-৫ (Lift-5), সাভার, ঢাকা। গুগল ম্যাপে স্থান দেখুন: https://share.google/6YEqN8H1nuFaoNcie",
    answerEn: "Our exact address: Savar Bus Stand, Captain Samad Tower, Lift-5, Savar, Dhaka. View on Google Maps: https://share.google/6YEqN8H1nuFaoNcie",
    category: "location"
  },
  {
    id: "faq-4",
    questionBn: "বুকিং বাতিল বা পরিবর্তন করার ফ্রি পলিসি কী?",
    questionEn: "What is the cancellation or modification policy?",
    answerBn: "চেক-ইন করার ২ ঘণ্টা পূর্বেও কল করে বুকিং রিশেডিউল বা বাতিল করতে পারবেন কোনো অতিরিক্ত ফি ছাড়াই।",
    answerEn: "You can reschedule or cancel for free up to 2 hours prior to your scheduled check-in time by calling our supervisor hotline.",
    category: "policy"
  }
];

// Rich patterns for automated concierge
export const receptionistReplies = {
  welcome: {
    bn: "সালাম ও শুভেচ্ছা! আমি দুবাই গেস্ট হাউসের ভার্চুয়াল অ্যাসিস্ট্যান্স। আমাদের এসি ও নন-এসি রুমের ফ্লেক্সিবল ডে ও নাইট প্যাকেজ (ভাড়া ৳১৫০০ থেকে শুরু) ও যেকোনো সময় চেক-ইন সুবিধা সম্পর্কে জানতে প্রশ্ন করুন!",
    en: "Greetings & Welcome! I am Dubai Guest House's Virtual Assistant. Ask me about our AC and Non-AC Day & Night packages (rates from BDT 1,500) and 24/7 check-in timing!"
  },
  rooms: {
    bn: "আমাদের সহজ রুম ক্যাটাগরি ও রেট:\n১) নন-এসি রুম (Non-AC Room):\n   • ডে স্টে (১২ ঘণ্টা): ৳১,৫০০\n   • নাইট স্টে (রাত্রীযাপন): ৳১,৬০০\n২) এসি রুম (AC Room):\n   • ডে স্টে (১২ ঘণ্টা): ৳২,২০০\n   • নাইট স্টে (রাত্রীযাপন): ৳২,৪০০\n\n🕒 চেক-ইন: যেকোনো সময় (24/7 Check-in)\n🕙 চেক-আউট: সকাল ৮:০০ টা থেকে রাত ৮:০০ টা",
    en: "Our room categories & rates:\n1) Non-AC Room:\n   • Day Stay (12 Hours): BDT 1,500\n   • Night Stay: BDT 1,600\n2) AC Room:\n   • Day Stay (12 Hours): BDT 2,200\n   • Night Stay: BDT 2,400\n\n🕒 Check-In: Any time 24/7\n🕙 Check-Out: 8:00 AM to 8:00 PM schedule"
  },
  location: {
    bn: "দুবাই গেস্ট হাউসের ঠিকানা: সাভার বাসস্ট্যান্ড, ক্যাপ্টেন সামাদ টাওয়ার, লিফট-৫ (Savar Bus Stand, Captain Samad Tower, Lift-5), সাভার, ঢাকা।",
    en: "Dubai Guest House Address: Savar Bus Stand, Captain Samad Tower, Lift-5, Savar, Dhaka."
  },
  food: {
    bn: "আমাদের অতিথিদের জন্য রয়েছে ইন-রুম সার্ভিস ও রিফ্রেশমেন্ট সুবিধা। চাহিদা অনুযায়ী চা, কফি, নাশতা এবং গরম খাবার সরবরাহ করা হয়।",
    en: "In-room dining & light refreshments available on request. Fresh tea, coffee, snacks, and meals served directly to your room."
  },
  contact: {
    bn: "আমাদের যোগাযোগের তথ্য:\n• ঠিকানা: সাভার বাসস্ট্যান্ড, ক্যাপ্টেন সামাদ টাওয়ার, লিফট-৫\n• রুম বুকিং হটলাইন: 01304-964077 - শুভ (সুপারভাইজার)\n• হোয়াটসঅ্যাপ লিংক: https://wa.me/8801304964077\n• গুগল ম্যাপ লোকেশন: https://share.google/6YEqN8H1nuFaoNcie",
    en: "Contact Information:\n• Address: Savar Bus Stand, Captain Samad Tower, Lift-5\n• Room Booking: +8801304-964077 - Shuvo (Supervisor)\n• WhatsApp Direct: https://wa.me/8801304964077\n• Google Map Location: https://share.google/6YEqN8H1nuFaoNcie"
  },
  default: {
    bn: "ধন্যবাদ আপনার বার্তার জন্য। এসি ও নন-এসি রুম, ক্যাপ্টেন সামাদ টাওয়ারে লোকেশন বা চেক-ইন পলিসি সম্পর্কে জানতে প্রশ্ন করতে পারেন। অথবা সরাসরি বুকিংয়ের জন্য 'Reservation/বুকিং' বাটনটি ক্লিক করুন।",
    en: "Thank you for your query! Ask me about AC/Non-AC rooms, location at Captain Samad Tower, or dining. You can also proceed directly with secure reservation inquiry above."
  }
};

export const dubaiGalleryImages: GalleryImage[] = [
  {
    id: "gal-1",
    titleBn: "এসি প্রিমিয়াম কিউরেটেড রুম (গুগল ম্যাপে যুক্ত)",
    titleEn: "AC Premium Curated Room (Added on Google Maps)",
    category: "google_maps",
    categoryNameBn: "গুগল ম্যাপ ফটো",
    categoryNameEn: "Google Maps Photo",
    imageUrl: "/src/assets/images/upscaled_ac_room_1785621125323.jpg",
    sourceLabelBn: "গুগল ম্যাপের ভেরিফাইড ছবি",
    sourceLabelEn: "Verified Google Maps Photo",
    locationLink: GOOGLE_MAPS_LOCATION_URL
  },
  {
    id: "gal-2",
    titleBn: "নন-এসি রিল্যাক্সিং রুম (গুগল ম্যাপে যুক্ত)",
    titleEn: "Non-AC Cozy Room (Added on Google Maps)",
    category: "google_maps",
    categoryNameBn: "গুগল ম্যাপ ফটো",
    categoryNameEn: "Google Maps Photo",
    imageUrl: "/src/assets/images/upscaled_non_ac_room_1785621142308.jpg",
    sourceLabelBn: "গুগল ম্যাপের ভেরিফাইড ছবি",
    sourceLabelEn: "Verified Google Maps Photo",
    locationLink: GOOGLE_MAPS_LOCATION_URL
  },
  {
    id: "gal-3",
    titleBn: "রিসেপশন অ্যান্ড ইনকোয়ারি ডেস্ক (ক্যাপ্টেন সামাদ টাওয়ার)",
    titleEn: "Reception & Inquiry Desk (Captain Samad Tower)",
    category: "reception",
    categoryNameBn: "রিসেপশন ও লবি",
    categoryNameEn: "Reception & Lobby",
    imageUrl: "/src/assets/images/guest_house_reception_gallery_1785622900730.jpg",
    sourceLabelBn: "দুবাই গেস্ট হাউস সাভার",
    sourceLabelEn: "Dubai Guest House Savar"
  },
  {
    id: "gal-4",
    titleBn: "জাতীয় স্মৃতিসৌধ (সাভারের গৌরবময় ল্যান্ডমার্ক)",
    titleEn: "National Martyrs' Memorial (Savar Landmark)",
    category: "savar_spots",
    categoryNameBn: "সাভার এরিয়া স্পট",
    categoryNameEn: "Savar Landmark",
    imageUrl: "/src/assets/images/savar_monument_gallery_1785622873171.jpg",
    sourceLabelBn: "গেস্ট হাউস থেকে ৩ কিমি দূরে",
    sourceLabelEn: "3 km from Guest House"
  },
  {
    id: "gal-5",
    titleBn: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয় ক্যাম্পাস ও শাপলা লেক",
    titleEn: "Jahangirnagar University Campus & Water Lily Lake",
    category: "savar_spots",
    categoryNameBn: "সাভার এরিয়া স্পট",
    categoryNameEn: "Savar Landmark",
    imageUrl: "/src/assets/images/jahangirnagar_lake_gallery_1785622886898.jpg",
    sourceLabelBn: "গেস্ট হাউস থেকে ১.৫ কিমি দূরে",
    sourceLabelEn: "1.5 km from Guest House"
  },
  {
    id: "gal-6",
    titleBn: "এক্সেকিউটিভ ফ্যামিলি সুইট বেডরুম",
    titleEn: "Executive Family Suite Bedroom",
    category: "rooms",
    categoryNameBn: "রুম ভিউ",
    categoryNameEn: "Room View",
    imageUrl: "/src/assets/images/executive_suite_room_1779398519939.png",
    sourceLabelBn: "দুবাই গেস্ট হাউস সাভার",
    sourceLabelEn: "Dubai Guest House Savar"
  },
  {
    id: "gal-7",
    titleBn: "লবি এন্ট্রান্স ও প্রবেশদ্বার (ক্যাপ্টেন সামাদ টাওয়ার, লিফট-৫)",
    titleEn: "Lobby Entrance (Captain Samad Tower, Lift-5)",
    category: "reception",
    categoryNameBn: "রিসেপশন ও লবি",
    categoryNameEn: "Reception & Lobby",
    imageUrl: "/src/assets/images/dubai_house_hero_1779398485894.png",
    sourceLabelBn: "সাভার বাসস্ট্যান্ড মোড়",
    sourceLabelEn: "Savar Bus Stand Crossing"
  },
  {
    id: "gal-8",
    titleBn: "ইন-রুম ডাইনিং অ্যান্ড ক্যাটারিং স্পেস",
    titleEn: "In-Room Catering & Refreshment Area",
    category: "reception",
    categoryNameBn: "রিসেপশন ও লবি",
    categoryNameEn: "Reception & Lobby",
    imageUrl: "/src/assets/images/buffet_dining_hall_1779398539244.png",
    sourceLabelBn: "দুবাই গেস্ট হাউস সাভার",
    sourceLabelEn: "Dubai Guest House Savar"
  }
];
