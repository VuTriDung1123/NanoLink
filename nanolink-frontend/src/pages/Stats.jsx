import { useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Search,
  MousePointerClick,
  Clock,
  Globe,
  Laptop,
  Smartphone,
  Activity,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Stats() {
  const [searchCode, setSearchCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [statsData, setStatsData] = useState(null);
  const [error, setError] = useState("");

  // Hàm "thám tử" dịch User Agent ra tên Hệ điều hành/Thiết bị
  const parseDevice = (ua) => {
    if (!ua) return "Không xác định";
    if (ua.includes("Android")) return "Android";
    if (ua.includes("iPhone") || ua.includes("iPad")) return "iOS";
    if (ua.includes("Windows")) return "Windows";
    if (ua.includes("Mac OS")) return "MacOS";
    if (ua.includes("Linux")) return "Linux";
    return "Khác";
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchCode.trim()) return;

    setLoading(true);
    setError("");
    setStatsData(null);

    try {
      // 1. Lọc lấy mã code nếu người dùng lỡ dán nguyên một đường link dài
      let finalCode = searchCode.trim();
      if (finalCode.includes("/")) {
        const parts = finalCode.split("/");
        finalCode = parts[parts.length - 1]; // Chỉ lấy phần chữ cuối cùng sau dấu gạch chéo
      }

      // 2. Cấu hình tự động đổi link API khi chạy Local hoặc Web
      const API_URL = import.meta.env.VITE_API_URL || "http://nanolink.local";

      const response = await axios.get(`${API_URL}/api/stats`, {
        params: { code: finalCode },
      });

      if (response.data.status === "success") {
        const data = response.data.data;

        const chartMap = {};
        data.recent_clicks.forEach((click) => {
          const date = new Date(click.clicked_at).toLocaleDateString("vi-VN");
          chartMap[date] = (chartMap[date] || 0) + 1;
        });

        const chartData = Object.keys(chartMap)
          .map((date) => ({
            date,
            clicks: chartMap[date],
          }))
          .reverse();

        setStatsData({ ...data, chartData });
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Không tìm thấy dữ liệu. Server báo lỗi!",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-sakura-50 flex flex-col font-sans text-gray-800">
      {/* NAVBAR NHO NHỎ */}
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

      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-8 flex flex-col gap-8">
        {/* KHUNG TÌM KIẾM */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-sakura-100 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
            Phân tích Lưu lượng
          </h2>
          <p className="text-gray-500 mb-6">
            Nhập phần đuôi liên kết rút gọn của bạn (VD: rickroll) để xem thống
            kê
          </p>

          <form onSubmit={handleSearch} className="max-w-xl mx-auto flex gap-3">
            <div className="flex-1 flex items-center rounded-2xl border-2 border-sakura-100 overflow-hidden focus-within:border-sakura-400 bg-gray-50 focus-within:bg-white transition-all">
              <span className="pl-4 text-gray-400">
                <Search size={20} />
              </span>
              <input
                type="text"
                placeholder="Nhập mã code..."
                className="w-full px-3 py-3 text-lg focus:outline-none text-gray-700 bg-transparent"
                value={searchCode}
                onChange={(e) => setSearchCode(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-sakura-500 to-rose-500 hover:from-sakura-600 hover:to-rose-600 transition-all shadow-md disabled:opacity-70"
            >
              {loading ? "Đang soi..." : "Xem ngay"}
            </button>
          </form>
          {error && <p className="text-rose-500 mt-4 font-medium">{error}</p>}
        </div>

        {/* HIỂN THỊ KẾT QUẢ THỐNG KÊ */}
        {statsData && (
          <div className="animate-[fadeIn_0.5s_ease-out] space-y-8">
            {/* THẺ TỔNG QUAN */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-sakura-100 flex items-center gap-5">
                <div className="w-14 h-14 bg-sakura-100 rounded-2xl flex items-center justify-center text-sakura-600">
                  <MousePointerClick size={28} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">
                    Tổng Lượt Click
                  </p>
                  <p className="text-3xl font-extrabold text-gray-900">
                    {statsData.total_clicks}
                  </p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-sakura-100 flex items-center gap-5 md:col-span-2">
                <div className="w-14 h-14 bg-rose-100 rounded-2xl flex items-center justify-center text-rose-600">
                  <Globe size={28} />
                </div>
                <div className="overflow-hidden w-full">
                  <p className="text-sm text-gray-500 font-medium">URL Gốc</p>
                  <a
                    href={statsData.original_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-lg font-bold text-gray-900 truncate block hover:text-sakura-600 transition-colors"
                  >
                    {statsData.original_url}
                  </a>
                </div>
              </div>
            </div>

            {/* BIỂU ĐỒ & BẢNG LỊCH SỬ */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Biểu đồ */}
              <div className="lg:col-span-2 bg-white p-6 rounded-3xl shadow-sm border border-sakura-100">
                <div className="flex items-center gap-2 mb-6">
                  <Activity className="text-sakura-600" />
                  <h3 className="text-xl font-bold text-gray-900">
                    Biểu đồ tương tác
                  </h3>
                </div>
                {statsData.chartData.length > 0 ? (
                  <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={statsData.chartData}>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="#fce7f3"
                          vertical={false}
                        />
                        <XAxis
                          dataKey="date"
                          stroke="#9ca3af"
                          fontSize={12}
                          tickLine={false}
                          axisLine={false}
                        />
                        <YAxis
                          stroke="#9ca3af"
                          fontSize={12}
                          tickLine={false}
                          axisLine={false}
                          allowDecimals={false}
                        />
                        <Tooltip
                          contentStyle={{
                            borderRadius: "12px",
                            border: "none",
                            boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                          }}
                          itemStyle={{ color: "#db2777", fontWeight: "bold" }}
                        />
                        <Line
                          type="monotone"
                          dataKey="clicks"
                          name="Lượt truy cập"
                          stroke="#ec4899"
                          strokeWidth={4}
                          dot={{
                            r: 4,
                            fill: "#ec4899",
                            strokeWidth: 2,
                            stroke: "#fff",
                          }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-72 flex items-center justify-center text-gray-400 font-medium">
                    Chưa có đủ dữ liệu để vẽ biểu đồ
                  </div>
                )}
              </div>

              {/* Bảng lịch sử */}
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-sakura-100 overflow-hidden flex flex-col h-[400px]">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="text-sakura-600" />
                  <h3 className="text-xl font-bold text-gray-900">
                    Click gần đây
                  </h3>
                </div>
                <div className="overflow-y-auto pr-2 flex-1 space-y-4 custom-scrollbar">
                  {statsData.recent_clicks.length > 0 ? (
                    statsData.recent_clicks.map((click, index) => {
                      const device = parseDevice(click.user_agent);
                      return (
                        <div
                          key={index}
                          className="flex justify-between items-center p-3 rounded-2xl hover:bg-sakura-50 transition-colors border border-transparent hover:border-sakura-100"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                              {device === "Android" || device === "iOS" ? (
                                <Smartphone size={18} />
                              ) : (
                                <Laptop size={18} />
                              )}
                            </div>
                            <div>
                              <p className="font-bold text-sm text-gray-800">
                                {device}
                              </p>
                              <p className="text-xs text-gray-500">
                                {click.ip_address}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-medium text-sakura-600">
                              {new Date(click.clicked_at).toLocaleTimeString(
                                "vi-VN",
                                { hour: "2-digit", minute: "2-digit" },
                              )}
                            </p>
                            <p className="text-[10px] text-gray-400">
                              {new Date(click.clicked_at).toLocaleDateString(
                                "vi-VN",
                              )}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-center text-gray-400 mt-10">
                      Liên kết này chưa có ai nhấn vào.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
