Highway Delite – Experience Booking Platform

A modern, responsive React + TypeScript + Vite web application for discovering and booking adventure experiences across India. 

Features real-time availability, date/time selection, promo code discounts, and a seamless checkout flow.

Features

Search & Filter experiences by title, location, or description

Detailed Experience View with images, pricing, and availability

Interactive Date & Time Picker with live slot availability

Quantity Selection and real-time price breakdown

Promo Code Support (10% off with valid codes)

Form Validation (email, full name)

Responsive Design powered by Tailwind CSS

Dummy Data with 8 curated experiences (Kayaking, Paragliding, Scuba, etc.)

frontend/

├── src/


│   ├── components/     # Reusable UI components

│   ├── pages/          # Route pages (Home, Details, Checkout, Result)

│   ├── data/           # Dummy experience data

│   ├── hooks/          # Custom React hooks

│   ├── types/          # TypeScript interfaces

│   ├── utils/          # Validation utilities

│   ├── App.tsx         # Router setup

│   └── main.tsx        # Entry point

├── public/             # Static assets

└── vite.config.ts      # Vite + Tailwind config


INSTALLATION OF THE PROJECT 

git clone <your-repo-url>

cd frontend

npm install

npm run dev
