import React from "react";
import { Link } from "react-router-dom";
import DashboardOverview from "../components/DashboardOverview";
import { useCoinData } from "../hooks/useCoinGecko";
import CoinRow from "../components/CoinRow";

function HomePage() {
  const { data, isLoading } = useCoinData();

  // Ambil top 5 coins untuk preview
  const topCoins = data ? data.slice(0, 5) : [];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">
          Selamat Datang di CryptoDash
        </h1>
        <p className="text-gray-400 text-lg">
          Pantau pergerakan pasar kripto secara real-time
        </p>
      </div>

      {/* Dashboard Overview */}
      <DashboardOverview />

      {/* Top 5 Coins Preview */}
      <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-700 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Top 5 Koin</h2>
          <Link
            to="/coins"
            className="text-yellow-400 hover:text-yellow-300 font-medium flex items-center space-x-2 transition-colors"
          >
            <span>Lihat Semua</span>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>

        {isLoading ? (
          <div className="p-6">
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="h-16 bg-gray-700 rounded animate-pulse"
                ></div>
              ))}
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-700 border-b border-gray-600">
                <tr className="text-left text-gray-300">
                  <th className="p-4 w-16 text-center">#</th>
                  <th className="p-4">Koin</th>
                  <th className="p-4 text-right">Harga</th>
                  <th className="p-4 text-right w-32">24j %</th>
                  <th className="p-4 text-right w-48 hidden md:table-cell">
                    Kap. Pasar
                  </th>
                </tr>
              </thead>
              <tbody>
                {topCoins.map((coin) => (
                  <CoinRow key={coin.id} coin={coin} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;
