# 🧮 React + Vite Unit

A simple, clean, and modular unit converter built with React + Vite, styled using Tailwind CSS. Users can convert values between meters (m), kilometers (km), and miles (mi) with a modern UI and reusable components.
This project is intentionally minimal, scalable, and easy to extend.

---

## 🚀 Features

- Convert between meters, kilometers, and miles
- Clean, modern UI with white background and light‑blue accents
- Fully modular structure with reusable components
- Responsive layout with Tailwind
- Clear and well‑commented code
- Includes utility conversion functions for clean separation of logic
- Helpful UI actions like swap units and reset

---

## 📁 Project Structure

```css
src/
├─ components/
│ ├─ Converter.jsx
│ ├─ UnitSelect.jsx
│ └─ NumericInput.jsx
├─ utils/
│ └─ conversions.js
├─ App.jsx
├─ main.jsx
└─ index.css
```

---

## 🛠️ Technologies Used

- React (Vite template)
- Tailwind CSS for styling
- JavaScript (ES Modules)

---

## 📦 Installation & Setup

1. Clone project
   ```bash
   git clone https://github.com/hencci/unit-converter.git
   cd unit-converter
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. Install TailwindCSS
   ```bash
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   ```
4. Start development server
   ```bash
   npm run dev
   ```
5. Visit local host

---

## 🎨 Tailwind Setup

Add the following to tailwind.config.js

```js
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "accent-blue": "#e6f6ff",
        "brand-blue": "#3b82f6",
      },
    },
  },
  plugins: [],
};
```

Then place this at the top of src/index.css:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## 🔧 How It Works

<b>Conversion Logic</b>

All conversion logic lives inside src/utils/conversions.js:

- Meters (m) are used as the base unit
- Converts between m ↔ km ↔ mi using a clean reusable function

<b>Reusable Components</b>

- NumericInput → Handles numeric input safely
- UnitSelect → Dropdown reused for selecting from/to units
- Converter → Main conversion card UI

---

## 🧾 License

This project is open-source and available under the MIT License.

---

## Screenshot

![Screenshot](/src/images/Converter%20screenshot.PNG)

---

## Live preview

https://hencci-unit-converter.netlify.app

---

## 👨‍💻 Author

Henry Moses

- [GitHub](https://github.com/hencci)
- [LinkedIn](https://linkedin.com/in/henry-orlu-moses-78bb74286)
