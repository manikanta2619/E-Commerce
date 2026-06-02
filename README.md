# E-Commerce Frontend Application

A responsive e-commerce frontend application built with React, Vite, Tailwind CSS, and Zustand. This application allows users to browse products, filter and sort them, manage a shopping cart, and proceed to checkout, featuring a modern, premium design.

## Features

- **Responsive Home Page**: Features a hero section, featured products, and a modern layout.
- **Product Listing**: Displays products fetched from the Fake Store API in a responsive grid.
- **Advanced Product Discovery**: Real-time search by title, category filtering, and sorting by price/name—all performed client-side without refetching data.
- **Mini Cart**: Accessible from the navigation bar, displays cart items, subtotal, and persists data across sessions.
- **Full Cart Page**: Detailed view of the cart with quantity adjustments, item removal, and an order summary.
- **State Management**: Uses Zustand for global state management and cart persistence.

## Tech Stack

- React (Functional Components, Hooks)
- Vite (Build Tool)
- React Router (Navigation)
- Tailwind CSS (Styling)
- Zustand (State Management)
- Axios (Data Fetching)
- Lucide React (Icons)

## Setup Instructions

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone <your-repo-url>
   cd e-commerce-application
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

4. **Build for production**:
   ```bash
   npm run build
   ```

## Approach

- **Component-Driven Architecture**: The application is broken down into reusable components (`ProductCard`, `MiniCart`, `Header`, `Footer`) to ensure maintainability.
- **Client-Side Filtering & Sorting**: Instead of making multiple API calls, the application fetches all products once and leverages `useMemo` in React to perform efficient, real-time filtering and sorting on the client side.
- **State Management**: Zustand was chosen for its minimal boilerplate and built-in middleware for `localStorage` persistence, which easily handles the cart state across sessions.
- **Design System**: Built with Tailwind CSS, utilizing a custom color palette defined in `tailwind.config.js` to create a premium, consistent visual hierarchy.

## Assumptions Made

- **API Capabilities**: Since the Fake Store API has limited filtering/sorting endpoints, all advanced filtering and sorting logic was implemented client-side for a snappier user experience.
- **Checkout Process**: The "Checkout" buttons currently act as placeholders, as no backend checkout endpoint or payment gateway was specified.
- **Shipping/Tax**: A static shipping cost ($10.00) is applied if the cart is not empty, and tax is assumed to be calculated later in the checkout flow.
