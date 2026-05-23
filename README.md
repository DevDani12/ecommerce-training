# Merkato Store

A modern e-commerce storefront built with React, Vite, Tailwind CSS, and React Router.

## Features

- Browse products with category filtering
- Add to cart with live quantity controls
- Cart page with order summary, shipping calculation, and checkout
- Responsive layout with a sticky header and mobile menu
- Orange brand theme throughout

## Tech Stack

- [React 19](https://react.dev/) — UI library
- [Vite](https://vite.dev/) — build tool with HMR
- [Tailwind CSS v3](https://tailwindcss.com/) — utility-first styling
- [React Router v6](https://reactrouter.com/) — client-side routing
- [PostCSS](https://postcss.org/) + [Autoprefixer](https://github.com/postcss/autoprefixer) — CSS processing

---

## Getting Started

### Prerequisites

- Node.js v18 or higher
- npm v9 or higher

### 1. Clone and install dependencies

```bash
git clone <your-repo-url>
cd merkato-store
npm install
```

### 2. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Tailwind CSS Setup

This project uses **Tailwind CSS v3** with PostCSS. Here's how it was set up from scratch, in case you need to replicate it.

### Install packages

```bash
npm install tailwindcss autoprefixer postcss
```

### Generate config files

```bash
npx tailwindcss init -p
```

This creates two files:

- `tailwind.config.js` — Tailwind configuration
- `postcss.config.js` — PostCSS configuration (auto-configured to use Tailwind and Autoprefixer)

### Configure content paths

Open `tailwind.config.js` and set the `content` array to tell Tailwind which files to scan for class names:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### Add Tailwind directives to your CSS

At the top of `src/index.css`, add:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

These three directives inject Tailwind's base reset, reusable component styles, and all utility classes into your stylesheet.

### Verify it works

Run `npm run dev` and use a Tailwind class like `className="text-orange-500"` in any component. If the color appears, Tailwind is working correctly.

---

## React Router Setup

### Install

```bash
npm install react-router-dom
```

### Wrap your app with BrowserRouter

In `src/main.jsx`:

```jsx
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
```

### Define routes in App.jsx

```jsx
import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/about" element={<About />} />
    </Routes>
  )
}
```

Use `<Link to="/path">` and `<NavLink to="/path">` for navigation instead of `<a href>` to avoid full page reloads.

---

## Project Structure

```
merkato-store/
├── components/
│   ├── header.jsx        # Sticky nav with cart badge
│   ├── footer.jsx        # Footer with nav links
│   └── style.css
├── src/
│   ├── assets/           # Images and icons
│   ├── context/
│   │   └── CartContext.jsx   # Global cart state
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Products.jsx  # Product grid with category filter
│   │   ├── Cart.jsx      # Cart with order summary
│   │   └── About.jsx
│   ├── App.jsx           # Route definitions
│   ├── main.jsx          # App entry point
│   └── index.css         # Global styles + Tailwind directives
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
