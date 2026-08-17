import React from "react";
import { Link } from "react-router-dom";

export default function ApiDocs() {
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
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-sakura-100">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-6">Tài liệu API API (Rất Đơn Giản)</h2>
          <p className="text-gray-600 mb-8">Hệ thống NanoLink cung cấp RESTful API cực kỳ dễ dùng, trả về 100% JSON chuẩn mực.</p>

          <div className="space-y-10">
            {/* Endpoint 1 */}
            <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-green-50 px-6 py-4 border-b border-gray-100 flex items-center gap-4">
                <span className="bg-green-500 text-white font-bold py-1 px-3 rounded-md text-sm">POST</span>
                <span className="font-mono text-gray-800 font-bold">/api/shorten</span>
              </div>
              <div className="p-6 bg-white space-y-4">
                <h3 className="font-bold text-gray-800">Tạo liên kết rút gọn</h3>
                <div>
                  <h4 className="text-sm font-bold text-gray-500 uppercase mb-2">Request Body (JSON hoặc Form-Data)</h4>
                  <pre className="bg-gray-50 p-4 rounded-xl text-sm font-mono overflow-x-auto text-gray-700 border border-gray-100">
{`{
  "original_url": "https://example.com/very-long-url", // Bắt buộc
  "custom_alias": "my-link",                           // Tùy chọn
  "password": "secret_password",                       // Tùy chọn
  "expires_in_days": 7                                 // Tùy chọn (1, 7, 30)
}`}
                  </pre>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-500 uppercase mb-2">Response (200 OK)</h4>
                  <pre className="bg-gray-50 p-4 rounded-xl text-sm font-mono overflow-x-auto text-gray-700 border border-gray-100">
{`{
  "status": "success",
  "message": "Tạo link thành công!",
  "data": {
    "short_url": "http://nanolink.com/my-link",
    "code": "my-link",
    "expires_at": "2026-08-23 10:00:00",
    "qr_code": "data:image/png;base64,iVBORw0KGgoAAAANSUh..."
  }
}`}
                  </pre>
                </div>
              </div>
            </div>

            {/* Endpoint 2 */}
            <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-blue-50 px-6 py-4 border-b border-gray-100 flex items-center gap-4">
                <span className="bg-blue-500 text-white font-bold py-1 px-3 rounded-md text-sm">GET</span>
                <span className="font-mono text-gray-800 font-bold">/api/stats?code={"{code}"}</span>
              </div>
              <div className="p-6 bg-white space-y-4">
                <h3 className="font-bold text-gray-800">Lấy thống kê truy cập</h3>
                <div>
                  <h4 className="text-sm font-bold text-gray-500 uppercase mb-2">Response (200 OK)</h4>
                  <pre className="bg-gray-50 p-4 rounded-xl text-sm font-mono overflow-x-auto text-gray-700 border border-gray-100">
{`{
  "status": "success",
  "data": {
    "code": "my-link",
    "original_url": "https://example.com/very-long-url",
    "total_clicks": 145,
    "created_at": "2026-08-16 10:00:00",
    "recent_clicks": [
      {
        "ip_address": "192.168.1.1",
        "user_agent": "Mozilla/5.0...",
        "clicked_at": "2026-08-16 11:25:10"
      }
    ]
  }
}`}
                  </pre>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
