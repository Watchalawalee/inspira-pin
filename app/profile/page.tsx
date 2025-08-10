'use client';

import React, { useEffect, useState } from "react";
import InspiraNavbar from '../components/button';
import ReviewTicket from "../components/reviewtickets";
import Image from 'next/image';
import Link from 'next/link';

interface Exhibition {
  _id: string;
  title: string;
  location: string;
  start_date?: string;
  end_date?: string;
  event_slot_time?: string;
  description?: string;
  cover_picture?: string;
}

interface Favorite {
  _id: string;
  exhibition_id: Exhibition;
}

interface User {
  _id: string;
  username: string;
  review?: string;
}

interface Review {
  _id: string;
  exhibition_id: Exhibition;
  image_url?: string;
  rating: number;
  user_id?: User;
}

const API = ""; 

// ✅ Mock Favorites
const mockFavorites: Favorite[] = [
  {
    _id: "fav1",
    exhibition_id: {
      _id: "exh1",
      title: "Exhibition One",
      location: "Bangkok",
      start_date: "2025-06-01",
      cover_picture: "/1_Art & Craft.jpg" // ✅ ใช้ภาพ others
    }
  },
  {
    _id: "fav2",
    exhibition_id: {
      _id: "exh2",
      title: "Exhibition Two",
      location: "Chiang Mai",
      start_date: "2025-07-15",
      cover_picture: "/2_beauty & fashion .jpg"
    }
  },
  {
    _id: "fav3",
    exhibition_id: {
      _id: "exh1",
      title: "Exhibition One",
      location: "Bangkok",
      start_date: "2025-06-01",
      cover_picture: "/6_concert.jpg" // ✅ ใช้ภาพ concert
    }
  },
  {
    _id: "fav4",
    exhibition_id: {
      _id: "exh2",
      title: "Exhibition Two",
      location: "Chiang Mai",
      start_date: "2025-07-15",
      cover_picture: "/10_others.jpg" // ✅ ใช้ภาพ others
    }
  }, {
    _id: "fav5",
    exhibition_id: {
      _id: "exh2",
      title: "Exhibition Two",
      location: "Chiang Mai",
      start_date: "2025-07-15",
      cover_picture: "/1_Art & Craft.png"
    }
  },
];

// ✅ Mock Reviews พร้อมรายละเอียดใหม่
const mockReviews: Review[] = [
  {
    _id: "rev1",
    exhibition_id: {
      _id: "exh3",
      title: "พาใจกลับบ้าน HOMECOMING",
      location: "MMAD at MunMun Srinakarin, 2nd fl.",
      start_date: "2024-07-24",
      end_date: "2025-06-20",
      event_slot_time: "10:00 - 18:00",
      description:
        '<p>บริษัท อายดรอปเปอร์ ฟิลล์ และ MMAD, MunMun Srinakarin เล็งเห็นความสำคัญของการส่งเสริมให้ประชาชน ตระหนักรู้และป้องกันปัญหาสุขภาพจิต ซึ่งเป็นอีกหนทางสำคัญในการช่วยให้ปัญหาสุขภาพจิตของคนไทย มีทิศทางที่ดีขึ้น ด้วยการออกแบบและสร้างสรรค์พื้นที่เชิงบำบัด (Therapeutic Space) ผสานกับองค์ความรู้ด้าน Digital Art ที่เป็นรูปแบบของสื่อที่มีความดึงดูดน่าสนใจ ด้วยการใช้แสง, สี, เสียง และสัมผัส เพื่อเน้นการทำงานกับฐานกาย ซึ่งเป็นฐานสำคัญในการทำงานกับอารมณ์ความรู้สึกต่างๆ ที่เกิดขึ้นภายในจิตใจ พร้อมร้อยเรียงเรื่องราวของเนื้อหา ภายใต้แนวคิดและตัวแปรทางจิตวิทยา ‘ความเมตตากรุณาต่อตัวเอง’ (Self-compassion) เพื่อส่งเสริมสุขภาวะ และเอื้อให้เกิดการตระหนักรู้ด้านสุขภาพใจ</p>',
      cover_picture: "/1_Art & Craft.jpg",
    },
    image_url: "/review3.jpeg",
    rating: 5,
    user_id: {
      _id: "user2",
      username: "Watchalawalee",
      review: "ชอบงานศิลปะและการจัดแสดงมากๆค่ะ",
    },
  },

];

const ProfilePage: React.FC = () => {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    // ใช้ mock data ตรง ๆ
    setFavorites(mockFavorites);
    setReviews(mockReviews);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 relative ">
      {/* BG */}
      <Image
        src="/bglogin.svg"
        alt="Background"
        width={1440}
        height={200}
        className="absolute bottom-0 z-10 min-w-screen object-fill object-bottom"
      />

      <div className="bg-white min-h-screen px-6 py-8 w-full relative z-0">
        <InspiraNavbar />

        <div className="max-w-6xl mx-auto py-10 px-6">
          {/* Favorites */}
          <h1
            className="text-4xl font-medium mb-6 "
            style={{ fontFamily: "var(--font-playball)", color: "#5372A4" }}
          >
            MY FAVORITE EXHIBITIONS
          </h1>
          <div className="px-10 overflow">
            <ul className="flex gap-8 min-w-max ">
              {favorites.length === 0 ? (
                <li className="text-gray-500">ยังไม่มีรายการโปรด</li>
              ) : (
                favorites.map((fav) => {
                  const imgPath = fav.exhibition_id.cover_picture || "";
                  const src = imgPath.startsWith("http")
                    ? imgPath
                    : `${API}${imgPath}`;
                  const id = fav.exhibition_id._id;

                  return (
                    <li key={fav._id}>
                      <Link href={`/event/${id}`}>
                        <div className="relative w-[180px] h-[350px] rounded-xl overflow-hidden shadow-2xl cursor-pointer transition-transform duration-300 origin-bottom hover:scale-[1.1]">
                          <img
                            src={src}
                            alt={fav.exhibition_id.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </Link>
                    </li>
                  );
                })
              )}
            </ul>
          </div>

         {/* Reviews */}
<h1 className="text-4xl font-medium my-6"
            style={{ fontFamily: "var(--font-playball)", color: "#5372A4" }}
>MY REVIEW</h1>
          {reviews.length === 0 ? (
            <p className="text-gray-500">ยังไม่มีรีวิว</p>
          ) : (
            reviews.map((rev) => {
              const imgSrc = rev.image_url || ""; // ใช้ตรงๆ เพราะ API เป็นว่าง
              const id = rev.exhibition_id._id;

              return (
                <div key={rev._id} className="mb-8">
                  <Link href={`/event/${id}`}>
                    <div className="cursor-pointer z-10">
                      <ReviewTicket 
                        imageUrl={imgSrc}
                        title={rev.exhibition_id.title}
                        location={rev.exhibition_id.location}
                        datetime={rev.exhibition_id.start_date || "-"}
                        rating={`${rev.rating}/5`}
                        reviewText={rev.user_id?.review || ""}
                      />
                    </div>
                  </Link>
      </div>
    );
  })
)}
        </div>
        <div className="carousel-container px-10 overflow-x-auto">
          <ul className="carousel-items flex gap-6 min-w-max">{/* ... */}</ul>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
