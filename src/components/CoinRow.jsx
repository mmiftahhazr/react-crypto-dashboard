import React from "react";
import { useNavigate } from "react-router-dom";

// 'coin' akan menjadi prop yang kita kirim dari App.jsx
function CoinRow({ coin }) {
  const navigate = useNavigate();
  const handleRowClick = () => {
    navigate(`/coin/${coin.id}`); // Pindah halaman ke /coin/bitcoin, dll.
  };
  // Helper untuk format angka besar (Kapitalisasi Pasar)
  const formatMarketCap = (cap) => {
    if (cap > 1_000_000_000) {
      return `${(cap / 1_000_000_000).toFixed(2)} Miliar`; // Miliar
    } else if (cap > 1_000_000) {
      return `${(cap / 1_000_000).toFixed(2)} Juta`; // Juta
    }
    return cap.toLocaleString();
  };

  // Tentukan warna teks berdasarkan 24h change (Positif/Negatif)
  const changeColor =
    coin.price_change_percentage_24h > 0
      ? "text-green-500" // Jika > 0, warna hijau
      : "text-red-500"; // Jika <= 0, warna merah

  return (
    <tr
      className="border-b border-gray-700 hover:bg-gray-700 cursor-pointer"
      onClick={handleRowClick}
    >
      <td className="p-4 text-center text-gray-400">{coin.market_cap_rank}</td>
      <td className="p-4">
        <div className="flex items-center">
          <img
            src={coin.image}
            alt={coin.name}
            className="w-8 h-8 mr-3 rounded-full"
          />
          <span className="font-medium text-lg">{coin.name}</span>
          <span className="text-gray-400 ml-2 uppercase text-sm">
            {coin.symbol}
          </span>
        </div>
      </td>
      <td className="p-4 text-right font-semibold text-lg">
        ${coin.current_price.toLocaleString()}
      </td>
      <td className={`p-4 text-right font-medium ${changeColor}`}>
        {coin.price_change_percentage_24h.toFixed(2)}%
      </td>
      <td className="p-4 text-right text-gray-300 hidden md:table-cell">
        ${formatMarketCap(coin.market_cap)}
      </td>
    </tr>
  );
}

export default CoinRow;
