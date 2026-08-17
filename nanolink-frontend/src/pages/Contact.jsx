import React from "react";
import { Link } from "react-router-dom";
import { Mail, Globe, Coffee, MessageCircle } from "lucide-react";

export default function Contact() {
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

      <main className="flex-1 w-full max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Liên Hệ "Thằng Dev"</h2>
          <p className="text-gray-600 text-lg">Nếu hệ thống lỗi, cứ chửi thẳng. Đừng ngại! 😂</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-sakura-100 flex flex-col gap-6">
            <h3 className="text-2xl font-bold text-gray-800">Thông tin liên hệ</h3>
            <p className="text-gray-500 leading-relaxed">
              Dự án NanoLink được xây dựng bằng cả tấm lòng và 1 đống mồ hôi. Nếu bạn thấy dự án hữu ích, đừng ngại click sao Github hoặc bao mình 1 ly cà phê nhé.
            </p>
            
            <div className="space-y-4">
              <a href="#" className="flex items-center gap-4 p-4 rounded-2xl bg-sakura-50 hover:bg-sakura-100 transition-colors text-sakura-700 font-medium">
                <Mail size={24} /> dev.mongmanh@nanolink.com
              </a>
              <a href="#" className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors text-gray-700 font-medium">
                <Globe size={24} /> github.com/VuTriDung1123
              </a>
              <a href="#" className="flex items-center gap-4 p-4 rounded-2xl bg-rose-50 hover:bg-rose-100 transition-colors text-rose-600 font-medium">
                <Coffee size={24} /> Buy me a coffee
              </a>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-sakura-100">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Gửi tin nhắn chửi mắng</h3>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Tin nhắn đã được gửi thẳng vào thùng rác! 🌸"); }}>
              <div>
                <label className="block text-sm font-bold text-gray-600 mb-2">Tên của bạn (Hoặc biệt danh)</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-sakura-400 focus:ring-2 focus:ring-sakura-50 bg-gray-50 focus:bg-white transition-all" placeholder="Người dùng bức xúc..." required />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-600 mb-2">Lời chửi (hoặc góp ý)</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-sakura-400 focus:ring-2 focus:ring-sakura-50 bg-gray-50 focus:bg-white transition-all resize-none" placeholder="Web chạy chán quá Dev ơi..." required></textarea>
              </div>
              <button type="submit" className="w-full py-4 rounded-xl font-bold text-white bg-sakura-500 hover:bg-sakura-600 transition-colors flex items-center justify-center gap-2 shadow-sm">
                <MessageCircle size={20} /> Gửi Đi Cho Bõ Tức
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
