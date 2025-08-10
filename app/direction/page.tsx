'use client';

import { useEffect, useState } from 'react';
import InspiraNavbar from '../components/button';
import Image from 'next/image';

export default function MockDirectionPage() {
  const [event] = useState<any>({
    title: 'พาใจกลับบ้าน',
    title_en: 'HOMECOMING',
    category: 'Art & Design',
    latitude: 13.7563,
    longitude: 100.5018
  });

  const [busStops] = useState<any[]>([
    {
      stop_id: '1',
      stop_name: 'ป้ายหน้ามหาวิทยาลัย',
      latitude: 13.7565,
      longitude: 100.5019,
      distance: 120,
      min_price: 15,
      max_price: 15,
      routes: [
        { short_name: '4-13 (75)', long_name: 'อู่ธารทิพย์ - หัวลำโพง' },
      ]
    },
    {
      stop_id: '2',
      stop_name: 'ป้ายหน้ามหาวิทยาลัย',
      latitude: 13.7566,
      longitude: 100.5021,
      distance: 120,
      min_price: 21,
      max_price: 21,
      routes: [   
         { short_name: '21', long_name: 'วัดคู่สร้าง – จุฬาลงกรณ์มหาวิทยาลัย' }
]
    }
  ]);

  const [allStops] = useState<any[]>([
    { stop_id: '1', stop_name: 'ป้ายหน้ามหาวิทยาลัย' },
    { stop_id: '2', stop_name: 'ป้ายตรงข้ามห้าง' }
  ]);

  const getTransportIcon = (name: string) => {
    const thaiNameOnly = name.split(/;|,/)[0].trim();
    if (/BTS|MRT|ARL|SRT|BRT/.test(thaiNameOnly)) return '🚆';
    if (/ท่าเรือ/.test(thaiNameOnly)) return '⛴️';
    return '🚍︎';
  };

  return (
    <div className="p-4">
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
      <div className="relative mt-20 mb-6 text-center">
        <button 
  onClick={() => window.history.back()} 
  className="absolute left-0 top-1/2 -translate-y-1/2 !text-black px-4 py-2 rounded-lg text-[24px]"
>
  ❮
</button>
<button 
  onClick={() => window.history.back()} 
  className="absolute right-0 top-1/2 -translate-y-1/2 !text-black px-4 py-2 rounded-lg text-[32px]"
>
  ♡
</button>

        <div>
          <h1 className="text-2xl font-bold text-blue-800 inline-block">
            {event?.title || 'Loading...'} {event?.title_en ? event.title_en.toUpperCase() : ''}
          </h1>
          {event?.category && (
            <div className="mt-4">
              <span className="inline-block px-4 py-1 text-xs bg-[#5372A4] !text-white rounded-full">
                {event.category}
              </span>
            </div>
          )}
        </div>
        <div>
          <h1 className="text-2xl font-bold pt-4 text-[#5372A4] inline-block">
            Public Transport Directions
          </h1>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 max-w-7xl mx-auto">
        {/* LEFT: Bus Stop Info */}
        
        <div className="flex-1">
          <h1 className="text-2xl font-bold pt-4 !text-black inline-block">
            แผนการเดินทางที่แนะนำ
          </h1>
  <div className="grid gap-4">
    {busStops.map((stop) => {
      const icon = getTransportIcon(stop.stop_name);
      const price =
        stop.min_price == null || stop.max_price == null
          ? 'ยังไม่มีข้อมูล'
          : stop.min_price === stop.max_price
          ? `${stop.min_price} บาท`
          : `${stop.min_price} - ${stop.max_price} บาท`;
      const distance = stop.distance ? `${stop.distance} เมตร` : 'ไม่ทราบระยะทาง';

      return stop.routes.length > 0 ? (
  stop.routes.map((route: any, rIndex: number) => (
    <div
      key={`${stop.stop_id}-${route.short_name}-${rIndex}`}
      className="bg-white rounded-2xl shadow-lg p-4 flex flex-col gap-3"
    >
      <div className="text-black font-semibold text-lg">{stop.stop_name}</div>
      <div className="text-base text-gray-700">ระยะทาง : {distance}</div>

      {/* ICON + ROUTE NAME + PRICE */}
      <div className="flex items-start gap-4">
        {/* ICON + PRICE (แนวตั้ง) */}
        <div className="flex flex-col items-center">
          <div className="text-5xl">{icon}</div>
          <div className="text-base text-black mt-1">{price}</div>
        </div>

        {/* ROUTE NAME */}
        <div className="flex flex-col justify-center">
          <div className="text-base text-black">
            สาย <strong className="text-lg">{route.short_name}</strong> - {route.long_name?.split(';')[0] || 'ไม่ทราบชื่อเส้นทาง'}
          </div>
        </div>
      </div>
    </div>
  ))
) : (
  // unchanged empty state
  <div key={`empty-${stop.stop_id}`} className="bg-white rounded-2xl shadow p-4 flex flex-col gap-3">
    <div className="font-semibold text-lg text-black">{stop.stop_name}</div>
    <div className="text-base text-gray-700">ระยะทาง : {distance}</div>
    <div className="flex flex-col items-center">
      <div className="text-4xl">{icon}</div>
      <div className="text-base text-black mt-1">{price}</div>
    </div>
    <div className="text-base text-gray-600 italic">ไม่มีข้อมูลเส้นทาง</div>
  </div>
);

    })}
  </div>
</div>


        {/* RIGHT: Input + Map */}
        <div className="flex-1">
          <div className="text-center mb-3">
            <input
              list="stop-suggestions"
              id="startStopInput"
              placeholder="Start : Select bus stop"
              className="m-1 p-2 rounded-md border w-3/4"
            />
            <datalist id="stop-suggestions">
              {allStops.map((stop) => (
                <option key={stop.stop_id} value={stop.stop_name} />
              ))}
            </datalist>
            <button className="m-1 px-3 py-2 rounded-md bg-yellow-300">📍 Use current location</button>
            <button className="m-1 px-3 py-2 rounded-md bg-blue-800 text-white">🧭 Suggested Routes</button>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-4 mt-4">
            <h3 className="font-semibold mb-2 text-lg">🚍︎ Suggested Routes</h3>
            <div id="routes-display text-lg">กรุณาเลือกป้ายเริ่มต้น</div>
          </div>
          <h2 className="text-center font-bold text-lg mt-8">🗺️ Map</h2>
          <div id="map" className="w-[630px] h-[500px] rounded-2xl shadow-lg mt-2 overflow-hidden">
  <img
    src="/map.png"
    alt="แผนที่บริเวณนิทรรศการ"
    className="w-[630px] h-[500px] object-cover"
  />
</div>

        </div>
      </div>
    </div>
  );
}
