import { useQuery } from "@tanstack/react-query";
import axios from "axios";

// URL API CoinGecko
const API_URL = "https://api.coingecko.com/api/v3/coins/markets";

// Fungsi untuk mengambil data
const fetchCoins = async () => {
  const { data } = await axios.get(API_URL, {
    params: {
      vs_currency: "usd", // Mata uang
      order: "market_cap_desc", // Urutkan berdasarkan kapitalisasi pasar
      per_page: 100, // Ambil 100 koin teratas
      page: 1,
      sparkline: false,
    },
  });
  return data;
};

// Custom Hook kita
export function useCoinData() {
  return useQuery({
    queryKey: ["coins"], // Nama unik untuk query ini
    queryFn: fetchCoins, // Fungsi yang akan dijalankan
  });
}

// 1. Fungsi untuk mengambil detail koin (deskripsi, dll.)
const fetchCoinDetail = async (coinId) => {
  const { data } = await axios.get(
    `https://api.coingecko.com/api/v3/coins/${coinId}`,
    {
      params: {
        localization: "false", // Matikan data bahasa
        tickers: false,
        market_data: true,
        community_data: false,
        developer_data: false,
        sparkline: false,
      },
    }
  );
  return data;
};

// 2. Fungsi untuk mengambil data grafik (histori harga)
const fetchCoinChart = async (coinId) => {
  const { data } = await axios.get(
    `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart`,
    {
      params: {
        vs_currency: "usd",
        days: "7", // Ambil data 7 hari terakhir
        interval: "daily", // Data harian
      },
    }
  );
  return data.prices; // Kita hanya butuh array 'prices'
};

// --- HOOK BARU ---

// 1. Hook untuk detail
export function useCoinDetail(coinId) {
  return useQuery({
    queryKey: ["coinDetail", coinId], // Kunci unik berdasarkan coinId
    queryFn: () => fetchCoinDetail(coinId),
    enabled: !!coinId, // Hanya jalankan query jika coinId ada
  });
}

// 2. Hook untuk grafik
export function useCoinChart(coinId) {
  return useQuery({
    queryKey: ["coinChart", coinId], // Kunci unik
    queryFn: () => fetchCoinChart(coinId),
    enabled: !!coinId, // Hanya jalankan jika coinId ada
  });
}
