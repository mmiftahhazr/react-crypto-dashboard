import { QueryClient } from "@tanstack/react-query";

// Buat satu 'client' yang akan kita gunakan di seluruh aplikasi
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // Data dianggap "fresh" selama 5 menit
      cacheTime: 1000 * 60 * 15, // Data disimpan di cache selama 15 menit
      refetchOnWindowFocus: false, // Tidak fetch ulang saat ganti tab
    },
  },
});

export default queryClient;
