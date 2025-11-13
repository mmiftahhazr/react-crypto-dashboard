import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router-dom"; // 1. Import router
import queryClient from "./queryClient.js";
import "./index.css";

import App from "./App.jsx"; // 2. App akan jadi Layout kita
import HomePage from "./pages/HomePage.jsx"; // 3. Import Halaman
import CoinsPage from "./pages/CoinsPage.jsx";
import CoinDetailPage from "./pages/CoinDetailPage.jsx";

// 4. Buat konfigurasi router
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // App.jsx adalah "bungkus" (Layout)
    children: [
      {
        path: "/", // Halaman utama (Dashboard)
        element: <HomePage />,
      },
      {
        path: "/coins", // Halaman daftar semua koin
        element: <CoinsPage />,
      },
      {
        path: "/coin/:coinId", // Halaman detail (dinamis)
        element: <CoinDetailPage />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      {/* 5. Ganti <App /> dengan <RouterProvider /> */}
      <RouterProvider router={router} />
    </QueryClientProvider>
  </React.StrictMode>
);
