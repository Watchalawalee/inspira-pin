'use client';

interface Review {
  _id: string;
  rating: number;
  review: string;
  image_url?: string;
  user_id: {
    _id?: string;
    username?: string;
  } | string | null;
}

interface ReviewSectionProps {
  allReviews: Review[];
  userId: string | null;
  onEditReview?: () => void; // callback เมื่อกดแก้ไข (ถ้าต้องการ)
}

export default function ReviewSection({ allReviews, userId, onEditReview }: ReviewSectionProps) {
  if (userId === undefined) return null;

  const renderStars = (rating: number) =>
    '★'.repeat(rating) + '☆'.repeat(5 - rating);

  const userReview = userId
    ? allReviews.find((r) => {
        const uid = typeof r.user_id === 'object' ? r.user_id?._id : r.user_id;
        return uid === userId;
      })
    : null;

  const others = userId
    ? allReviews.filter((r) => {
        const uid = typeof r.user_id === 'object' ? r.user_id?._id : r.user_id;
        return uid !== userId;
      }).reverse()
    : [...allReviews].reverse();

  return (
    <div className="mt-8">
<h1 className="text-xl !text-[#5b78a4] flex items-center justify-center font-semibold mb-4 gap-2">
  Reviews
  <span className="flex items-center !text-[#5b78a4] text-xl">
    {'★'.repeat(4)}{'☆'} 
    <span className="ml-2 !text-[#5b78a4] text-xl">(4.5 / 5)</span>
  </span>
</h1>
      {/* รีวิวของผู้ใช้ */}
      {userReview ? (
        <div className="mb-6 bg-gray-100 p-4 rounded shadow">
          <div className="flex items-center justify-between">
            <strong>รีวิวของคุณ</strong>
            <button
              onClick={onEditReview}
              className="text-sm text-blue-600 hover:underline ml-2"
              type="button"
            >
              แก้ไข
            </button>
          </div>
          <div className="text-yellow-500 text-lg">{renderStars(userReview.rating)}</div>
          <p className="text-sm mt-2">{userReview.review}</p>
          {userReview.image_url && (
            <img
              src={`${process.env.NEXT_PUBLIC_API_BASE ?? ''}${userReview.image_url}`}
              alt="รูปรีวิว"
              className="mt-2 rounded max-h-48"
            />
          )}
        </div>
      ) : null}

      {/* รีวิวจากผู้ใช้อื่นทั้งหมด */}
      {/* รีวิวจากผู้ใช้อื่นทั้งหมด */}
<div>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {others.length === 0 && <p>ยังไม่มีรีวิวอื่นๆ</p>}

    {others.map((r) => {
      const username =
        typeof r.user_id === 'object' && r.user_id
          ? r.user_id.username || 'ผู้ใช้งาน'
          : 'ผู้ใช้งาน';

      return (
        <div
          key={r._id}
          className="relative rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:scale-[1.05] hover:shadow-[0_0_15px_rgba(91,120,164,0.8)]"
        >
          {r.image_url ? (
            <div
              className="relative h-60 bg-cover bg-center"
              style={{ backgroundImage: `url(${process.env.NEXT_PUBLIC_API_BASE ?? ''}${r.image_url})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 text-white z-10">
                <div className="font-semibold">{username}</div>
                <div className="text-yellow-400">{renderStars(r.rating)} ({r.rating}/5)</div>
                <p className="text-sm mt-2">{r.review}</p>
              </div>
            </div>
          ) : (
            <div className="bg-white p-4 rounded-xl h-60 flex flex-col justify-between">
              <div>
                <div className="font-semibold text-gray-800">{username}</div>
                <div className="text-yellow-500">{renderStars(r.rating)} ({r.rating}/5)</div>
                <p className="text-sm mt-2 text-gray-700">{r.review}</p>
              </div>
            </div>
          )}
        </div>
      );
    })}
  </div>

  {/* ปุ่ม View More อยู่ซ้ายมือด้านล่าง */}
  <div className="mt-4 right-0 text-right">
    <button className="text-sm text-black hover:underline"> View More&gt;</button>
  </div>
</div>
    </div>
  );
}
