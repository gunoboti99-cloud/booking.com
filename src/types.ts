/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Room {
  id: string;
  nameBn: string;
  nameEn: string;
  taglineBn: string;
  taglineEn: string;
  descriptionBn: string;
  descriptionEn: string;
  pricePerNight: number;
  dayStayNonAcPrice?: number;
  dayStayAcPrice?: number;
  nightStayNonAcPrice?: number;
  nightStayAcPrice?: number;
  capacity: number;
  bedTypeBn: string;
  bedTypeEn: string;
  sizeSft: number;
  featured: boolean;
  amenitiesBn: string[];
  amenitiesEn: string[];
  imageUrl: string;
  category: "deluxe" | "executive" | "family";
}

export interface BookingInquiry {
  id: string;
  guestName: string;
  phone: string;
  email: string;
  checkInDate: string;
  checkOutDate: string;
  roomId: string;
  stayType?: "day_12h" | "night" | "full_stay";
  acPreference?: "non_ac" | "ac";
  guestsCount: number;
  specialRequests: string;
  totalPrice: number;
  calculatedNights: number;
  referenceNumber: string;
  createdAt: string;
  status: "pending" | "confirmed" | "cancelled";
}

export interface Amenity {
  id: string;
  nameBn: string;
  nameEn: string;
  iconName: string;
  descriptionBn: string;
  descriptionEn: string;
  comingSoon?: boolean;
}

export interface SavarAttraction {
  id: string;
  nameBn: string;
  nameEn: string;
  distanceBn: string;
  distanceEn: string;
  descriptionBn: string;
  descriptionEn: string;
  imageUrl?: string;
}

export interface FAQItem {
  id: string;
  questionBn: string;
  questionEn: string;
  answerBn: string;
  answerEn: string;
  category: "service" | "policy" | "location";
}

export interface Review {
  id: string;
  authorBn: string;
  authorEn: string;
  rating: number;
  commentBn: string;
  commentEn: string;
  dateBn: string;
  dateEn: string;
  roleBn: string;
  roleEn: string;
}

export interface GalleryImage {
  id: string;
  titleBn: string;
  titleEn: string;
  category: "all" | "rooms" | "google_maps" | "reception" | "savar_spots";
  categoryNameBn: string;
  categoryNameEn: string;
  imageUrl: string;
  sourceLabelBn?: string;
  sourceLabelEn?: string;
  locationLink?: string;
}
