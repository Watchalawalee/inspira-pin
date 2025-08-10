'use client';

import React from "react";

type Props = {
  imageUrl: string;    // รูปรีวิว
  title: string;
  location: string;
  datetime: string;
  rating: string;
  reviewText: string;  // ข้อความรีวิว
};

// API base ว่าง
const API = "";

const ReviewTicket: React.FC<Props> = ({
  imageUrl,
  title,
  location,
  datetime,
  rating,
  reviewText
}) => {
  // ใช้ imageUrl ตรงๆ เพราะ API เป็นว่าง
  const src = imageUrl.startsWith('http') ? imageUrl : `${API}${imageUrl}`;

  return (
    <div
      className="relative w-full max-w-4xl h-[300px] bg-no-repeat bg-cover bg-center text-[#3c5a99] z-10"
      style={{
        backgroundImage: 'url("/reviewticket.svg")',
      }}
    >
      {/* รูปรีวิวด้านซ้าย */}
      <div className="absolute left-15 w-1/3 h-[300px] rounded-xl overflow-hidden shadow-lg z-10">
        <img
          src={src}
          alt="Review Image"
          className="w-full h-full object-cover"
        />
      </div>

      {/* ข้อมูลรีวิวด้านขวา */}
      <div className="absolute right-6  w-[50%] flex flex-col justify-between h-[90%] p-4 overflow-y-auto">
        <div>
          <h2 className="text-xl font-bold mb-2">{title}</h2>
          <p className="text-sm mb-1">
            📍 <span className="font-semibold">Location:</span> {location}
          </p>
          <p className="text-sm mb-4">
            📅 <span className="font-semibold">Date & Time:</span> {datetime}
          </p>
        </div>
        <div>
          <p className="font-bold text-lg mb-2">Review</p>
          <p className="text-xl mb-4">
            ★★★★★ <span className="text-sm">({rating})</span>
          </p>
          <p className="text-base leading-relaxed whitespace-pre-wrap">{reviewText}</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewTicket;
