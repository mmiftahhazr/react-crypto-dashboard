import React from "react";
import { useParams } from "react-router-dom"; // 1. Import useParams
import { useCoinDetail, useCoinChart } from "../hooks/useCoinGecko"; // 2. Import hook baru
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"; // 3. Import Recharts

// Helper untuk format data grafik
const formatChartData = (data) => {
  if (!data) return [];
  return data.map((entry) => ({
    // Ubah timestamp (entry[0]) menjadi tanggal yang bisa dibaca
    date: new Date(entry[0]).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
    }),
    // Harga (entry[1])
    price: entry[1],
  }));
};

function CoinDetailPage() {
  // 4. Ambil 'coinId' dari URL
  const { coinId } = useParams();

  // 5. Panggil kedua hook
  const {
    data: detail,
    isLoading: isLoadingDetail,
    isError: isErrorDetail,
  } = useCoinDetail(coinId);
  const {
    data: chart,
    isLoading: isLoadingChart,
    isError: isErrorChart,
  } = useCoinChart(coinId);

  const formattedChartData = formatChartData(chart);

  // Tampilkan pesan loading gabungan
  if (isLoadingDetail || isLoadingChart) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-2xl text-blue-300">Memuat data detail koin...</p>
      </div>
    );
  }

  // Tampilkan error
  if (isErrorDetail || isErrorChart) {
    return (
      <p className="text-center text-lg text-red-500">Gagal memuat data.</p>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* --- Bagian Header Detail Koin --- */}
      <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
        <img src={detail.image.large} alt={detail.name} className="w-24 h-24" />
        <div>
          <h1 className="text-5xl font-bold">{detail.name}</h1>
          <span className="text-2xl text-gray-400 uppercase">
            {detail.symbol}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* --- Kolom Kiri (Grafik) --- */}
        <div className="md:col-span-2 bg-gray-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Grafik Harga (7 Hari)</h2>
          {/* ResponsiveContainer membuat grafik mengisi penuh kontainer induknya.
            Ini penting agar 'recharts' menjadi responsif.
          */}
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={formattedChartData}>
              <XAxis dataKey="date" stroke="#9CA3AF" />
              <YAxis
                stroke="#9CA3AF"
                domain={["auto", "auto"]}
                tickFormatter={(value) => `$${value.toLocaleString()}`}
              />
              <Tooltip
                contentStyle={{ backgroundColor: "#1F2937", border: "none" }}
                labelStyle={{ color: "#F9FAFB" }}
                formatter={(value) => [`$${value.toLocaleString()}`, "Harga"]}
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke="#FBBF24"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* --- Kolom Kanan (Statistik & Deskripsi) --- */}
        <div className="md:col-span-1 flex flex-col gap-8">
          {/* Statistik */}
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Statistik</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Peringkat</span>
                <span className="font-semibold text-lg">
                  #{detail.market_cap_rank}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Harga Saat Ini</span>
                <span className="font-semibold text-lg">
                  ${detail.market_data.current_price.usd.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Kap. Pasar</span>
                <span className="font-semibold text-lg">
                  ${detail.market_data.market_cap.usd.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Deskripsi */}
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Tentang {detail.name}</h2>
            {/* Deskripsi dari API berisi HTML. Kita harus render menggunakan
              'dangerouslySetInnerHTML' (sama seperti di proyek catatan).
              'prose' adalah kelas Tailwind untuk styling teks default.
            */}
            <div
              className="text-gray-300 prose prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: detail.description.en }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoinDetailPage;
