import React from "react";
import { useCoinData } from "../hooks/useCoinGecko";
import { Link } from "react-router-dom";

function DashboardOverview() {
  const { data, isLoading } = useCoinData();

  // Hitung statistik dari data
  const stats = React.useMemo(() => {
    if (!data || data.length === 0) {
      return {
        totalMarketCap: 0,
        totalVolume: 0,
        topGainer: null,
        topLoser: null,
        avgChange24h: 0,
      };
    }

    const totalMarketCap = data.reduce(
      (sum, coin) => sum + (coin.market_cap || 0),
      0
    );
    const totalVolume = data.reduce(
      (sum, coin) => sum + (coin.total_volume || 0),
      0
    );

    // Cari koin dengan perubahan terbesar (positif dan negatif)
    const sortedByChange = [...data].sort(
      (a, b) =>
        (b.price_change_percentage_24h || 0) -
        (a.price_change_percentage_24h || 0)
    );
    const topGainer = sortedByChange[0];
    const topLoser = sortedByChange[sortedByChange.length - 1];

    // Rata-rata perubahan 24 jam
    const avgChange24h =
      data.reduce(
        (sum, coin) => sum + (coin.price_change_percentage_24h || 0),
        0
      ) / data.length;

    return {
      totalMarketCap,
      totalVolume,
      topGainer,
      topLoser,
      avgChange24h,
    };
  }, [data]);

  const formatCurrency = (value) => {
    if (value >= 1_000_000_000_000) {
      return `$${(value / 1_000_000_000_000).toFixed(2)}T`;
    } else if (value >= 1_000_000_000) {
      return `$${(value / 1_000_000_000).toFixed(2)}B`;
    } else if (value >= 1_000_000) {
      return `$${(value / 1_000_000).toFixed(2)}M`;
    }
    return `$${value.toLocaleString()}`;
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-gray-800 rounded-lg p-6 animate-pulse">
            <div className="h-4 bg-gray-700 rounded w-24 mb-4"></div>
            <div className="h-8 bg-gray-700 rounded w-32"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Statistik Utama */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Market Cap */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-300 text-sm font-medium">
              Total Market Cap
            </h3>
            <svg
              className="w-6 h-6 text-blue-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <p className="text-3xl font-bold text-white">
            {formatCurrency(stats.totalMarketCap)}
          </p>
        </div>

        {/* Total Volume */}
        <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-lg p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-200 text-sm font-medium">
              Total Volume 24h
            </h3>
            <svg
              className="w-6 h-6 text-green-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
              />
            </svg>
          </div>
          <p className="text-3xl font-bold text-white">
            {formatCurrency(stats.totalVolume)}
          </p>
        </div>

        {/* Average Change 24h */}
        <div
          className={`bg-gradient-to-br rounded-lg p-6 shadow-lg ${
            stats.avgChange24h >= 0
              ? "from-emerald-600 to-emerald-800"
              : "from-red-600 to-red-800"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-200 text-sm font-medium">
              Rata-rata Perubahan 24h
            </h3>
            <svg
              className={`w-6 h-6 ${
                stats.avgChange24h >= 0 ? "text-emerald-300" : "text-red-300"
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  stats.avgChange24h >= 0
                    ? "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    : "M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"
                }
              />
            </svg>
          </div>
          <p className="text-3xl font-bold text-white">
            {stats.avgChange24h >= 0 ? "+" : ""}
            {stats.avgChange24h.toFixed(2)}%
          </p>
        </div>

        {/* Total Coins */}
        <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-200 text-sm font-medium">Total Koin</h3>
            <svg
              className="w-6 h-6 text-purple-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          </div>
          <p className="text-3xl font-bold text-white">
            {data ? data.length : 0}
          </p>
        </div>
      </div>

      {/* Top Gainer & Loser */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Gainer */}
        {stats.topGainer && (
          <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-4 text-green-400">
              Top Gainer 24h
            </h3>
            <Link
              to={`/coin/${stats.topGainer.id}`}
              className="flex items-center justify-between hover:bg-gray-700 p-4 rounded-lg transition-colors"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={stats.topGainer.image}
                  alt={stats.topGainer.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-semibold text-lg">
                    {stats.topGainer.name}
                  </p>
                  <p className="text-gray-400 text-sm uppercase">
                    {stats.topGainer.symbol}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg text-white">
                  ${stats.topGainer.current_price.toLocaleString()}
                </p>
                <p className="text-green-400 font-semibold">
                  +{stats.topGainer.price_change_percentage_24h.toFixed(2)}%
                </p>
              </div>
            </Link>
          </div>
        )}

        {/* Top Loser */}
        {stats.topLoser && (
          <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-4 text-red-400">
              Top Loser 24h
            </h3>
            <Link
              to={`/coin/${stats.topLoser.id}`}
              className="flex items-center justify-between hover:bg-gray-700 p-4 rounded-lg transition-colors"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={stats.topLoser.image}
                  alt={stats.topLoser.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-semibold text-lg">{stats.topLoser.name}</p>
                  <p className="text-gray-400 text-sm uppercase">
                    {stats.topLoser.symbol}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg text-white">
                  ${stats.topLoser.current_price.toLocaleString()}
                </p>
                <p className="text-red-400 font-semibold">
                  {stats.topLoser.price_change_percentage_24h.toFixed(2)}%
                </p>
              </div>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardOverview;
