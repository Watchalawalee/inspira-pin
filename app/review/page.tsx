'use client';

import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Camera, Trash } from 'lucide-react';
import InspiraNavbar from '../components/button';

export default function ReviewFormPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [exhibitionId, setExhibitionId] = useState<string | null>(null);
  const [rating, setRating] = useState<number>(0);
  const [reviewText, setReviewText] = useState('');
  const [photo, setPhoto] = useState<File | null>(null);
  const [existingReviewId, setExistingReviewId] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const [showPopup, setShowPopup] = useState<boolean>(false);
  const searchParams = useSearchParams();

  const fetchData = async () => {
    if (!slug) return;

    try {
      const eventRes = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/exhibitions/${slug}`);
      if (eventRes.ok) {
        setExhibitionId(slug as string);
        return;
      }
    } catch {}

    try {
      const reviewRes = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/reviews/id/${slug}`);
      if (reviewRes.ok) {
        const review = await reviewRes.json();
        setExhibitionId(review.exhibition_id._id || review.exhibition_id);
        setRating(review.rating);
        setReviewText(review.review);
        setExistingReviewId(review._id);
        if (review.image_url) {
          setPreviewImage(`${process.env.NEXT_PUBLIC_API_BASE}${review.image_url}`);
        }
      } else {
        alert('ไม่พบข้อมูลนิทรรศการหรือรีวิว');
      }
    } catch (err) {
      console.error('Error fetching review:', err);
      alert('เกิดข้อผิดพลาดในการดึงข้อมูล');
    }
  };

  useEffect(() => {
    fetchData();
  }, [slug]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhoto(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    setPhoto(null);
    setPreviewImage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!rating) return alert('กรุณาให้คะแนน');

    // ไม่ต้องรอ exhibitionId สำหรับ mockup UI
    setShowPopup(true);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      <InspiraNavbar />
      <Image
        src="/regis1.svg"
        alt="Background"
        fill
        className="absolute inset-0 -z-10 object-cover"
      />
      <h1 className="text-3xl font-bold mt-8 mb-6 z-10 text-[#2D3E50]">พาใจกลับบ้าน HOMECOMING</h1>

      <h1 className="text-3xl font-bold mb-6 z-10 text-[#2D3E50]">Review</h1>

      <form
        onSubmit={handleSubmit}
        className="w-[700px] h-[391px] mx-auto p-4 bg-white rounded-xl shadow space-y-4 z-10"
      >
        <div className="flex gap-1 text-2xl cursor-pointer left-0">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              className="select-none"
            >
              {(hoveredRating || rating) >= star ? '★' : '☆'}
            </span>
          ))}
        </div>

        <textarea
          id="reviewText"
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          rows={4}
          className="w-full h-[250px] p-4 bg-gray-100 rounded-lg placeholder-gray-500 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
          placeholder="พิมพ์รีวิวของคุณที่นี่..."
          style={{ border: 'none', resize: 'none' }}
        />

        <div className="mt-4">
          <div className="flex justify-end">
            <label
              htmlFor="photo"
              className="flex items-center gap-2 cursor-pointer text-gray-600 hover:text-gray-800"
            >
              <Camera size={20} />
              <input
                type="file"
                id="photo"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />
            </label>
          </div>

          {previewImage && (
            <div className="relative mt-2 group">
              <img
                src={previewImage}
                alt="รูปที่แนบ"
                className="max-h-48 w-full rounded-lg shadow-md object-cover"
              />
              <button
                type="button"
                onClick={handleRemoveImage}
                className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition opacity-0 group-hover:opacity-100"
              >
                <Trash size={18} />
              </button>
            </div>
          )}
        </div>

        <div className="flex justify-center">
          <button
            type="submit"
            className="w-[128px] mt-2 bg-[#5372A4] hover:bg-[#3d5987] text-white py-2 rounded-full text-base font-semibold transition-colors"
          >
            Review
          </button>
        </div>
      </form>

      {/* ✅ ป็อปอัปแสดงหลังส่งแบบฟอร์ม */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 max-w-sm text-center">
            <h2 className="text-xl font-bold mb-2 text-green-600">✅ บันทึกรีวิวเรียบร้อยแล้ว!</h2>
            <p className="text-gray-700 mb-4">ขอบคุณที่ร่วมแชร์ประสบการณ์ของคุณ 🙏</p>
            <button
              onClick={() => setShowPopup(false)}
              className="px-4 py-2 bg-[#5372A4] text-white rounded-full hover:bg-[#3d5987] transition"
            >
              ปิด
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
