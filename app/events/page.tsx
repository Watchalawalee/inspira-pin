'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import ReviewSection from '@/app/components/reviewsection';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Lens } from '@/app/components/lens';
import { CardBody, CardContainer } from "@/app/components/3d-card";
import InspiraNavbar from '../components/button';
import Image from 'next/image';


export default function EventDetailPage() {
  const { slug } = useParams();
  const router = useRouter();

  const [userId, setUserId] = useState<string | null>('mock-user-id');
  const [event, setEvent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);

  const mockReviews = [
    {
      _id: 'r1',
      rating: 5,
      review: 'นิทรรศการยอดเยี่ยมมาก! ประทับใจสุด ๆ',
      image_url: '/review1.jpg',
      user_id: {
        _id: 'user1',
        username: 'Alice',
      },
    },
    {
      _id: 'r2',
      rating: 4,
      review: 'ชอบงานศิลปะและการจัดแสดงมากๆค่ะ',
      image_url: '/review3.jpeg',
      user_id: {
        _id: 'user2',
        username: 'Watchalawalee',
      },
    },
    // เพิ่มรีวิวอื่นๆ ได้ตามต้องการ
  ];

  useEffect(() => {
    const mockEvent = {
      title: 'พาใจกลับบ้าน HOMECOMING',
      location: 'MMAD at MunMun Srinakarin, 2nd fl.',
      start_date: '2024-07-24',
      end_date: '2025-06-20',
      event_slot_time: '10:00 - 18:00',
      description:
        '<p>บริษัท อายดรอปเปอร์ ฟิลล์ และ MMAD, MunMun Srinakarin เล็งเห็นความสำคัญของการส่งเสริมให้ประชาชน ตระหนักรู้และป้องกันปัญหาสุขภาพจิต ซึ่งเป็นอีกหนทางสำคัญในการช่วยให้ปัญหาสุขภาพจิตของคนไทย มีทิศทางที่ดีขึ้น ด้วยการออกแบบและสร้างสรรค์พื้นที่เชิงบำบัด (Therapeutic Space) ผสานกับองค์ความรู้ด้าน Digital Art ที่เป็นรูปแบบของสื่อที่มีความดึงดูดน่าสนใจ ด้วยการใช้แสง, สี, เสียง และสัมผัส เพื่อเน้นการทำงานกับฐานกาย ซึ่งเป็นฐานสำคัญในการทำงานกับอารมณ์ความรู้สึกต่างๆ ที่เกิดขึ้นภายในจิตใจ พร้อมร้อยเรียงเรื่องราวของเนื้อหา ภายใต้แนวคิดและตัวแปรทางจิตวิทยา ‘ความเมตตากรุณาต่อตัวเอง’ (Self-compassion) เพื่อส่งเสริมสุขภาวะ และเอื้อให้เกิดการตระหนักรู้ด้านสุขภาพใจ</p>',
      cover_picture: '1_Art & Craft.jpg',
    };

    setEvent(mockEvent);
    setLoading(false);
  }, [slug]);

  const toggleFavorite = () => {
    if (!userId) {
      alert('กรุณาเข้าสู่ระบบก่อน');
      return;
    }
    setIsFavorite((prev) => !prev);
  };

  if (userId === undefined) return null;
  if (loading) return <div className="text-center mt-20">กำลังโหลดข้อมูล...</div>;
  if (error) return <div className="text-center mt-20 text-red-500">{error}</div>;
  if (!event) return <div className="text-center mt-20">ไม่พบนิทรรศการ</div>;

  return (
    <div>
      <div className="fixed inset-0 -z-10 w-full h-full">
  <Image
    src="/bg-event.svg"
    alt="Background"
    layout="fill"
    objectFit="cover"
    className="w-fit h-fit"
  />
</div>

      <InspiraNavbar />
      <main className="px-4 py-8 max-w-3xl mx-auto relative mt-20">
        
        <Link href="/" className="text-blue-600 underline absolute top-4 left-4">
          ⬅
        </Link>

        <button onClick={toggleFavorite} className="absolute top-4 right-4 text-2xl focus:outline-none">
          <motion.span animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 0.3 }}>
            {isFavorite ? '❤️' : '🤍'}
          </motion.span>
        </button>

        <div className="mb-6 text-center">
          {event.cover_picture && (
            <Lens className="mb-4">
              <img
                src={event.cover_picture}
                alt={event.title}
                className="rounded-lg shadow-xl max-h-[300px] w-full object-contain"
              />
            </Lens>
          )}
          <h1 className="text-3xl font-bold !text-[#5b78a4] mb-2">{event.title}</h1>
          <div className="text-sm !text-[#5b78a4]">
            <p>📍 {event.location}</p>
            <p>🗓 {event.start_date} - {event.end_date}</p>
            <p>🕒 {event.event_slot_time || '-'}</p>
          </div>
        </div>

        <div className="flex justify-center mb-4">
          <CardContainer className="inter-var">
            <CardBody
              className="bg-gradient-to-br from-[#d0e6f7] to-[#ffd1dc] w-[736px] rounded-3xl shadow-2xl p-6"
            >
              <h2 className="text-2xl font-semibold !text-[#5b78a4] mb-4">About Exhibition</h2>
              <div
                className="!text-[#ffff] text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: event.description }}
              />
            </CardBody>
          </CardContainer>
        </div>

        <ReviewSection allReviews={mockReviews} exhibitionId={slug as string} userId={userId} />

        <div className="mt-6 flex justify-center gap-4">
          <Link
            href={`/direction/${slug}`}
            className="bg-gray-200 text-gray-800 py-2 px-6 rounded-lg shadow-2xl hover:bg-gray-300"
          >
            How to get there?
          </Link>

          <button
            onClick={() => {
              if (!userId) {
                alert('กรุณาเข้าสู่ระบบก่อนเขียนรีวิว');
                router.push('/login');
                return;
              }
              router.push(`/review/${slug}`);
            }}
            className="bg-[#5b78a4] text-white py-2 px-6 rounded-lg shadow-2xl hover:bg-blue-700"
          >
            Write a Review
          </button>
        </div>
      </main>
    </div>
  );
}
