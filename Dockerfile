# ==============================================
# Tahap 1: Build Environment (Menggunakan Node.js)
# ==============================================
# Kita gunakan image Node.js versi LTS (misal Node 20)
# 'alpine' agar image initial-nya ringan.
FROM node:24-alpine AS build

# Tentukan working directory di dalam container
WORKDIR /app

# Salin file package.json dan package-lock.json terlebih dahulu.
# Ini trik agar Docker caching dependency lebih efisien.
COPY package*.json ./

# Install dependency project
RUN npm install

# Salin seluruh source code project ke dalam working directory
COPY . .

# Jalankan perintah build untuk menghasilkan file statis (dist/build)
# Sesuaikan command ini dengan yang ada di package.json kamu (biasanya 'build')
RUN npm run build

# ==============================================
# Tahap 2: Production Environment (Menggunakan Nginx)
# ==============================================
# Kita gunakan image Nginx Alpine yang sangat ringan untuk melayani file statis
FROM nginx:alpine

# Salin hasil build dari Tahap 1 (AS build) ke folder HTML bawaan Nginx
# CATATAN PENTING:
# - Jika kamu pakai Vite, hasilnya biasanya di folder '/app/dist'.
# - Jika kamu pakai Create React App (CRA), hasilnya di '/app/build'.
# Ubah line di bawah sesuai framework yang kamu gunakan.
COPY --from=build /app/dist /usr/share/nginx/html

# Ekspos port 80 (port standar HTTP)
EXPOSE 80

# Jalankan Nginx
CMD ["nginx", "-g", "daemon off;"]