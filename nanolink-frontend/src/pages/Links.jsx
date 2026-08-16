import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Link as LinkIcon, Lock, Globe, Clock, Copy } from "lucide-react";

export default function Links() {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    fetchLinks();
  }, []);

  const fetchLinks = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || "";
      const response = await axios.get(`${API_URL}/api/links`);
      if (response.data.status === "success") {
        setLinks(response.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-sakura-50 flex flex-col font-sans text-gray-800">
      <header className="w-full max-w-6xl mx-auto px-6 py-4 flex justify-between items-center bg-white/50 backdrop-blur-md sticky top-0 z-10 border-b border-sakura-100">
        <Link
          to="/"
          className="flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform"
        >
          <span className="text-2xl">🌸</span>
          <h1 className="text-xl font-extrabold text-sakura-600 tracking-tight">
            NanoLink
          </h1>
        </Link>
        <Link
          to="/"
          className="px-5 py-2 bg-white text-sakura-600 font-bold rounded-full shadow-sm hover:shadow-md border border-sakura-200 transition-all"
        >
          ← Về trang chủ
        </Link>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-sakura-100">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
              <LinkIcon className="text-sakura-600" size={32} /> Danh sách Link
            </h2>
            <span className="bg-sakura-100 text-sakura-600 py-1 px-4 rounded-full font-bold text-sm">
              Tổng cộng: {links.length}
            </span>
          </div>

          {loading ? (
            <div className="text-center py-10 text-gray-500 font-medium animate-pulse">
              Đang tải dữ liệu...
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-sakura-50 text-sakura-700">
                    <th className="p-4 rounded-tl-xl font-bold">
                      Liên kết ngắn
                    </th>
                    <th className="p-4 font-bold">URL Gốc</th>
                    <th className="p-4 font-bold text-center">Bảo mật</th>
                    <th className="p-4 rounded-tr-xl font-bold">Ngày tạo</th>
                  </tr>
                </thead>
                <tbody>
                  {links.map((link) => (
                    <tr
                      key={link.id}
                      className="border-b border-sakura-50 hover:bg-gray-50 transition-colors"
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <a
                            href={link.short_url}
                            target="_blank"
                            rel="noreferrer"
                            className="font-bold text-sakura-600 hover:underline"
                          >
                            /{link.custom_alias || link.short_code}
                          </a>
                          <button
                            onClick={() =>
                              navigator.clipboard.writeText(link.short_url)
                            }
                            className="text-gray-400 hover:text-sakura-500"
                          >
                            <Copy size={16} />
                          </button>
                        </div>
                      </td>
                      <td
                        className="p-4 max-w-xs truncate text-gray-600"
                        title={link.original_url}
                      >
                        <div className="flex items-center gap-2">
                          <Globe
                            size={16}
                            className="text-gray-400 flex-shrink-0"
                          />
                          <span className="truncate">{link.original_url}</span>
                        </div>
                      </td>
                      <td className="p-4 text-center">
                        {link.has_password ? (
                          <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-700 px-2 py-1 rounded-md text-xs font-bold">
                            <Lock size={12} /> Có Pass
                          </span>
                        ) : (
                          <span className="text-gray-400 text-xs font-medium">
                            Công khai
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-gray-500 text-sm flex items-center gap-2">
                        <Clock size={16} />
                        {new Date(link.created_at).toLocaleDateString("vi-VN")}
                      </td>
                    </tr>
                  ))}
                  {links.length === 0 && (
                    <tr>
                      <td
                        colSpan="4"
                        className="text-center py-8 text-gray-500"
                      >
                        Chưa có liên kết nào được tạo.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
