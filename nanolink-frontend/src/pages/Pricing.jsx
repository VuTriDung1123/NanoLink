import React from "react";
import { Link } from "react-router-dom";
import { Check, Star, Zap } from "lucide-react";

export default function Pricing() {
  return (
    <div className="min-h-screen bg-sakura-50 flex flex-col font-sans text-gray-800">
      <header className="w-full max-w-6xl mx-auto px-6 py-4 flex justify-between items-center bg-white/50 backdrop-blur-md sticky top-0 z-10 border-b border-sakura-100">
        <Link to="/" className="flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform">
          <span className="text-2xl">🌸</span>
          <h1 className="text-xl font-extrabold text-sakura-600 tracking-tight">NanoLink</h1>
        </Link>
        <Link to="/" className="px-5 py-2 bg-white text-sakura-600 font-bold rounded-full shadow-sm hover:shadow-md border border-sakura-200 transition-all">
          ← Về trang chủ
        </Link>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Bảng Giá (Mang Tính Tượng Trưng)</h2>
          <p className="text-gray-600 text-lg">Dự án "kiếm cơm qua ngày" nên giá cả cũng rất "cây nhà lá vườn".</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Gói Nghèo */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-sakura-100 flex flex-col hover:shadow-md transition-shadow relative">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Gói Nghèo Khỉ</h3>
            <div className="text-4xl font-extrabold text-gray-900 mb-4">0đ<span className="text-base font-medium text-gray-500">/mãi mãi</span></div>
            <p className="text-gray-500 mb-6">Dành cho các bạn sinh viên vượt khó, muốn xài chùa.</p>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3"><Check className="text-sakura-500" size={20} /> Tạo link không giới hạn</li>
              <li className="flex items-center gap-3"><Check className="text-sakura-500" size={20} /> Mã QR cơ bản</li>
              <li className="flex items-center gap-3 text-gray-400"><Check className="text-gray-300" size={20} /> Không có support</li>
            </ul>
            <button className="w-full py-3 rounded-xl font-bold text-sakura-600 bg-sakura-50 hover:bg-sakura-100 transition-colors">Đang Dùng</button>
          </div>

          {/* Gói Ủng Hộ */}
          <div className="bg-gradient-to-b from-sakura-50 to-white p-8 rounded-3xl shadow-lg border-2 border-sakura-300 flex flex-col relative transform md:-translate-y-4">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-sakura-500 to-rose-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-md flex items-center gap-1">
              <Star size={14} /> KHUYÊN DÙNG
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Gói Mua Ly Trà Sữa</h3>
            <div className="text-4xl font-extrabold text-sakura-600 mb-4">50k<span className="text-base font-medium text-gray-500">/lần</span></div>
            <p className="text-gray-500 mb-6">Đủ tiền cho Dev mua ly Phúc Long size L nhiều đá.</p>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3"><Check className="text-sakura-500" size={20} /> Tất cả tính năng của gói 0đ</li>
              <li className="flex items-center gap-3"><Check className="text-sakura-500" size={20} /> Lời cảm ơn chân thành từ đáy lòng</li>
              <li className="flex items-center gap-3"><Check className="text-sakura-500" size={20} /> Server thọ thêm được vài ngày</li>
            </ul>
            <button className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-sakura-500 to-rose-500 hover:from-sakura-600 hover:to-rose-600 transition-all shadow-md transform hover:scale-105">Donate Ngay</button>
          </div>

          {/* Gói Tỷ Phú */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-sakura-100 flex flex-col hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Gói Đại Gia Bao Nuôi</h3>
            <div className="text-4xl font-extrabold text-gray-900 mb-4">5 củ<span className="text-base font-medium text-gray-500">/tháng</span></div>
            <p className="text-gray-500 mb-6">Dành cho chủ tịch giả vờ làm người dùng bình thường.</p>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3"><Check className="text-sakura-500" size={20} /> Dev sẽ code bất cứ tính năng gì bạn muốn</li>
              <li className="flex items-center gap-3"><Check className="text-sakura-500" size={20} /> Đổi màu web theo phong thủy của bạn</li>
              <li className="flex items-center gap-3"><Check className="text-sakura-500" size={20} /> Hỗ trợ 24/7 kể cả lúc Dev đang ngủ</li>
            </ul>
            <button className="w-full py-3 rounded-xl font-bold text-gray-800 bg-gray-100 hover:bg-gray-200 transition-colors">Liên hệ bao nuôi</button>
          </div>
        </div>
      </main>
    </div>
  );
}
