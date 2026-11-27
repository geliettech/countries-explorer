# 🌍 Countries Explorer

A responsive, theme-switchable country information app powered by the REST Countries API v5. Built with React, Vite, and Material-UI, this project showcases API integration, dynamic routing, and a dark/light mode toggle. Solution to the [REST Countries API with Color Theme Switcher challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/rest-countries-api-with-color-theme-switcher-5cacc469fec04111f7b848ca).

---

## 📋 Table of Contents

- [Overview](#overview)
  - [The Challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Live Links](#live-links)
- [Development Process](#development-process)
  - [Tech Stack](#tech-stack)
  - [Key Features](#key-features)
  - [Project Structure](#project-structure)
  - [Key Learnings](#key-learnings)
  - [Future Improvements](#future-improvements)
  - [Resources](#resources)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

---

## 🔎 Overview

### The Challenge

Users should be able to:

- View all countries from the REST API on the homepage
- Search for a country by name
- Filter countries by region
- Click on a country to view more detailed information on a separate page
- Navigate to border countries from the country details page
- Toggle between light and dark themes

### Screenshot

![Desktop Preview](https://github.com/oge-dev/rest-countries-api-with-color-theme-switcher/blob/main/src/design/desktop-preview.jpg)

### Live Links

- 💻 **GitHub Repository**: [github/countries-explorer](https://github.com/geliettech/countries-explorer)
- 🌐 **Live Demo**: [countries-explorer-byoge](https://countries-explorer-byoge.vercel.app/)

---

## 🛠 Development Process

### Tech Stack

- **React 18** – JavaScript library for building user interfaces
- **Vite** – Next-generation frontend build tool
- **Material-UI (MUI) v6** – For reusable UI components and theming
- **Axios** – For making HTTP requests to the REST Countries API
- **React Router DOM v6** – For dynamic routing between pages
- **React Icons** – For consistent and scalable icon usage
- **CSS Modules** – For scoped component styling
- **ESLint** – For code linting and quality

### Key Features

- **Dark/Light Theme Toggle** – Persisted theme preference using MUI's `createTheme` and React Context
- **Country Search & Filter** – Real-time search by name and filter by region (Africa, Americas, Asia, Europe, Oceania)
- **Dynamic Routing** – Navigate to country details via `/country/:numericCode`
- **Border Country Navigation** – Click border countries to view their details
- **Responsive Design** – Mobile-first approach with CSS Grid and Flexbox
- **API Integration** – REST Countries API v5 with pagination support
- **Error Handling & Retry** – Graceful error states with retry functionality
- **Offline Fallback** – Mock data fallback when API is unavailable
- **Loading States** – Skeleton/indeterminate loaders for better UX

### Project Structure

```
src/
├── api/
│   ├── config.js          # Axios instance with API key auth
│   ├── countries.js       # API calls & data transformation
│   └── index.js           # API exports
├── components/
│   ├── DarkModeContext.jsx  # Theme context provider
│   ├── layout.jsx         # App layout with header & theme toggle
│   └── loader.jsx         # Loading spinner component
├── data/
│   ├── countries.js       # Mock country data (offline fallback)
│   └── index.js           # Data exports
├── hooks/
│   ├── useCountries.js    # Hook for fetching all countries
│   ├── useCountryDetails.js # Hook for single country + borders
│   └── index.js           # Hook exports
├── pages/
│   ├── home.jsx           # Homepage with search, filter & country grid
│   └── countryDetails.jsx # Country detail page with border navigation
├── styles/
│   ├── globals.css        # Global styles
│   ├── home.module.css    # Homepage component styles
│   └── countryDetails.module.css # Detail page styles
├── design/                # Design references (Figma screenshots)
├── App.jsx                # Root component with routing
└── main.jsx               # Entry point
```

### Key Learnings

This project helped strengthen knowledge in:

- 🔄 Building dynamic SPAs with React and React Router v6
- 📡 Fetching data with Axios, handling pagination, and managing API states
- 🌗 Implementing a dark/light mode toggle using MUI's `createTheme` and React Context
- 🧩 Organizing components with a scalable folder structure (api, hooks, components, pages)
- 🎨 Using CSS Modules for scoped styling alongside MUI's `sx` prop
- ⚡ Using Vite for fast development and optimized builds
- 🔐 Working with API key authentication and environment variables
- 🛡️ Implementing error boundaries, retry logic, and offline fallbacks
- 💾 Providing data fallback to mock data when the REST Countries API is unavailable

Example theme configuration:

```js
const theme = createTheme({
  palette: {
    mode: darkMode ? "dark" : "light",
    background: {
      default: darkMode ? "hsl(207, 26%, 17%)" : "hsl(0, 0%, 98%)",
      paper: darkMode ? "hsl(209, 23%, 22%)" : "hsl(0, 0%, 100%)",
    },
    text: {
      primary: darkMode ? "hsl(0, 0%, 100%)" : "hsl(200, 15%, 8%)",
    },
    action: {
      input: darkMode ? "hsl(0, 0%, 52%)" : "hsl(0, 0%, 52%)",
    },
  },
  typography: {
    fontFamily: '"Nunito Sans", serif',
    fontWeightLight: 300,
    fontWeightMedium: 600,
    fontWeightBold: 800,
  },
  boxShadow: darkMode
    ? "hsl(0, 0%, 100%, 0.1)"
    : "0px 0px 5px hsl(209, 23%, 22%, 0.1)",
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-notchedOutline": { border: "none" },
        },
      },
    },
  },
});
```

---

### Resources

- [Material UI Documentation](https://mui.com/) – For theming and reusable components
- [React Router](https://reactrouter.com/) – For handling routing and navigation
- [REST Countries API](https://restcountries.com/) – Official API source for country data (v5)
- [Vite Documentation](https://vitejs.dev/) – Build tool documentation
- [React Documentation](https://react.dev/) – Official React docs

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

Clone the repository:
```bash
git clone https://github.com/geliettech/countries-explorer.git
```

Navigate to the project folder:
```bash
cd countries-explorer
```

Install dependencies:
```bash
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
# Optional: Get a free API key from https://restcountries.com/sign-up
# Without it, the demo key returns only a single sample record
VITE_API_KEY=your_api_key_here

# Optional: Override the default API base URL
VITE_API_BASE_URL=https://api.restcountries.com/countries/v5
```

### Running the Development Server

Start the development server:
```bash
npm run dev
```

The app will open on [http://localhost:5173](http://localhost:5173) (Vite's default port)

### Building for Production

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

### Linting

Run ESLint:
```bash
npm run lint
```

---

## 👩‍💻 Author

- Frontend Mentor – [@geliettech](https://www.frontendmentor.io/profile/geliettech)
- GitHub – [@geliettech](https://github.com/geliettech)
- Twitter – [@geliettech](https://twitter.com/geliettech)

---

## 🙏 Acknowledgments

Thanks to [Frontend Mentor](https://www.frontendmentor.io/) for providing engaging, real-world development challenges. Special appreciation to the open-source community and documentation writers who make building awesome projects easier every day.