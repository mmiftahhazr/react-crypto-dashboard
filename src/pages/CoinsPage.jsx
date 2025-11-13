import React from "react";
import { useCoinData } from "../hooks/useCoinGecko";
import CoinRow from "../components/CoinRow";

function CoinsPage() {
  const { data, isLoading, isError, error } = useCoinData();

  // Helper untuk membuat 'skeleton' saat loading
  const renderLoadingSkeleton = () => {
    return [...Array(10)].map((_, index) => (
      <tr key={index} className="border-b border-gray-700">
        <td className="p-4">
          <div className="h-4 bg-gray-600 rounded w-8 animate-pulse"></div>
        </td>
        <td className="p-4">
          <div className="h-6 bg-gray-600 rounded w-32 animate-pulse"></div>
        </td>
        <td className="p-4">
          <div className="h-6 bg-gray-600 rounded w-24 animate-pulse"></div>
        </td>
        <td className="p-4">
          <div className="h-6 bg-gray-600 rounded w-16 animate-pulse"></div>
        </td>
        <td className="p-4 hidden md:table-cell">
          <div className="h-6 bg-gray-600 rounded w-28 animate-pulse"></div>
        </td>
      </tr>
    ));
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Daftar Koin Kripto</h2>
        <p className="text-gray-400">
          Lihat semua koin kripto teratas berdasarkan kapitalisasi pasar
        </p>
      </div>

      {isError && (
        <div className="bg-red-900/50 border border-red-700 rounded-lg p-4">
          <p className="text-center text-lg text-red-400">
            Error: {error.message}
          </p>
        </div>
      )}

      {/* Container untuk membuat tabel bisa di-scroll di layar kecil */}
      <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            {/* Header Tabel */}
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

            {/* Isi Tabel */}
            <tbody>
              {isLoading && renderLoadingSkeleton()}

              {data &&
                data.map((coin) => <CoinRow key={coin.id} coin={coin} />)}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default CoinsPage;
