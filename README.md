# Meow GPT Tracker 🐾

<div align="center">
  <img src="public/favicon.svg" width="120" alt="Meow Logo" />
  <p><strong>A beautiful, local-first web app to track ChatGPT usage limits and reset times.</strong></p>
  
  [![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)](#)
  [![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_v4-38B2AC?logo=tailwind-css&logoColor=white)](#)
  [![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)](#)
  [![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?logo=framer&logoColor=white)](#)
  [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](#)
  [![Vitest](https://img.shields.io/badge/Vitest-729B1B?logo=vitest&logoColor=white)](#)
</div>

<br />

> 🌍 *[Bấm vào đây để xem bản Tiếng Việt (Vietnamese version)](#phiên-bản-tiếng-việt-vietnamese-version)*

## 🌟 Overview
**Meow GPT Tracker** is a sleek, Production-Ready web application designed to help users track their ChatGPT usage limits. Built with the "Taste-Skill" design philosophy, it features a pastel color palette, soft UI/glassmorphism, micro-interactions, and a custom physics-based cursor.

### ✨ Features
- **Production-Grade Architecture**: Utilizes a **Global Singleton Timer** to calculate countdowns against system time (`Date.now()`), entirely eliminating browser background-tab throttling and drift.
- **Timezone-Safe Data**: Accurately parses local time inputs directly into UTC, ensuring that target countdowns remain resilient across DST changes and OS timezone differences.
- **Enterprise Storage Sync**: LocalStorage is fortified with data versioning, corrupted-data fallback, and **Cross-Tab Synchronization** using `StorageEvent`.
- **Performance Optimized**: Implements `React.memo` with highly optimized primitive comparison to ensure rendering scales to hundreds of accounts without frame drops. Stable deterministic hashing (`DJB2`) prevents UI flickering.
- **Micro-Interactions**: Features a custom physics spring paw cursor, dynamic floating Sakura petals, and a progress bar with a walking cat `🐈` that earns a crown `👑` when fully charged!

## 🚀 Quick Start
```bash
# 1. Clone the repository
git clone https://github.com/NguyenBaoChau2203/meow-gpt-tracker.git
cd meow-gpt-tracker

# 2. Install dependencies (Using pnpm)
pnpm install

# 3. Start the development server
pnpm run dev
```

## 🧪 Testing
The core logic (date conversions, percentage tracking, stable hashing, time formatting) is covered by comprehensive unit tests using **Vitest**.
```bash
pnpm test
```

---

<br />

## 🇻🇳 Phiên bản Tiếng Việt (Vietnamese Version)

## 🌟 Tổng quan
**Meow GPT Tracker** là một ứng dụng Web cục bộ tuyệt đẹp, được thiết kế để theo dõi thời gian hồi phục (usage reset) của các tài khoản ChatGPT. Ứng dụng theo đuổi triết lý thiết kế "Taste-Skill" với tone màu pastel, giao diện Soft-UI, cùng các hoạt ảnh tương tác vi mô (micro-interactions) tinh tế.

### ✨ Tính năng Nổi bật
- **Kiến trúc Chuẩn Production**: Sử dụng **Global Singleton Timer** (Bộ đếm toàn cục) đối chiếu với đồng hồ hệ thống thay vì cộng dồn, loại bỏ 100% tình trạng sai số (drift) và giới hạn tài nguyên (throttling) khi trình duyệt thu nhỏ Tab.
- **An toàn Múi giờ tuyệt đối**: Xử lý `datetime-local` bằng cách bóc tách chuỗi ngày tháng để chuyển trực tiếp sang UTC, đảm bảo dữ liệu đếm ngược không bao giờ bị sai lệch dù người dùng đổi múi giờ.
- **Lưu trữ Cấp doanh nghiệp**: Tích hợp phiên bản hóa (versioning) cho LocalStorage, tự động sao lưu khi dữ liệu hỏng, và **Đồng bộ Đa Tab (Cross-Tab Sync)** thời gian thực.
- **Tối ưu Hiệu năng Render**: Triển khai `React.memo` chặn re-render dây chuyền, giữ app chạy mượt 60fps kể cả khi có hàng chục bộ đếm cùng chạy. Dùng thuật toán băm chuỗi ổn định (`DJB2`) để chia màu Avatar, tránh hiện tượng chớp nháy giao diện.
- **Hoạt ảnh & Trải nghiệm (UX)**: Con trỏ chuột hình chân mèo bám theo vật lý lò xo (Spring physics), hoa anh đào rơi vô định, và thanh tiến trình đếm ngược có boss mèo đi bộ tới khi đội vương miện!

## 🚀 Hướng dẫn Cài đặt
```bash
# 1. Clone dự án về máy
git clone https://github.com/NguyenBaoChau2203/meow-gpt-tracker.git
cd meow-gpt-tracker

# 2. Cài đặt các gói thư viện (Dùng pnpm)
pnpm install

# 3. Chạy Server ở chế độ dev
pnpm run dev
```

## 🧪 Kiểm thử (Testing)
Tất cả các logic quan trọng (như thuật toán băm, format giờ, tính % tiến trình) đều đã được Test tự động bao phủ bằng **Vitest**.
```bash
pnpm test
```

<br />

<div align="center">
  <i>Coded with 💖 and 🐾 by Senior Cat Engineer</i>
</div>
