# The Super App

A premium, multi-feature React dashboard application called **The Super App**. It personalizes the user's view by combining user registrations, onboarding category selectors, real-time weather logs, self-rotating news cycles, note-taking pads, custom circular timers, and movie recommendations.

This project is built from scratch without any pre-made visual component frameworks (e.g. Material UI, Ant Design) in order to adhere strictly to the custom Figma design guidelines.

## 🚀 Key Features

1. **Authentication & Registration**: Validated form fields capturing Name, Username, Email, and Mobile.
2. **Category Onboarding**: Custom interest selection grid (requires a minimum selection of 3 categories to proceed).
3. **Responsive Dashboard Grid**:
   - **User Profile Widget**: Displays credentials and chosen category chips.
   - **Weather Widget**: Real-time clock and live conditions.
   - **Notes Widget**: Persistent text-saving pad connected directly to `localStorage`.
   - **News Widget**: Top stories looping automatically every 2 seconds.
   - **Timer Widget**: Circular progress ring countdown with Web Audio API sound alert.
4. **Movie Discovery**: Grouped carousels pulling movie titles corresponding to chosen categories. Displays a detailed overlay modal on click with cast list, descriptions, runtime, and ratings.

---

## 🛠️ Project Structure

```
super-app/
├── src/
│   ├── assets/
│   │   └── registration_banner.png  # Neon DJ registration screen graphic
│   ├── components/
│   │   ├── WeatherWidget.jsx        # Date, time, and live weather conditions
│   │   ├── NotesWidget.jsx          # Custom persistent notes pad
│   │   ├── NewsWidget.jsx           # Automatic rotating news headlines
│   │   ├── TimerWidget.jsx          # Circular SVG countdown and sound triggers
│   │   ├── MovieCard.jsx            # Interactive movie selection tile
│   │   └── MovieModal.jsx           # Full detail film modal display
│   ├── pages/
│   │   ├── Register.jsx             # Form page with input verification
│   │   ├── Categories.jsx           # Genre selection onboard panel
│   │   ├── Dashboard.jsx            # Main widgets workspace grid
│   │   └── Movies.jsx               # Movie recommendations list
│   ├── services/
│   │   └── apiServices.js           # API fetch routines and local fallbacks
│   ├── store/
│   │   └── useStore.js              # Central Zustand store context
│   ├── routes/
│   │   └── AppRoutes.jsx            # Protected navigation controls
│   ├── index.css                    # Main design system stylesheet
│   ├── App.jsx                      # App root routing coordinator
│   └── main.jsx                     # Entry mount file
└── package.json
```

---

## 🏃 Run the Application Locally

Follow these steps to initialize and boot the local hot-reloaded development server:

### 1. Install Dependencies
Run the command below to install all package modules:
```bash
npm install
```

### 2. Run Development Server
Start the client server using:
```bash
npm run dev
```
Open the provided URL (normally `http://localhost:5173`) in your web browser.

### 3. Build for Production
To package the project assets for deployment, compile them with:
```bash
npm run build
```
Production assets will be exported under the `dist/` directory.

---

## 🔑 Custom API Configurations (Optional)

By default, the application runs on a rich offline database mapping the exact items shown in the Figma templates. To hook it up to live production servers, simply supply API key arguments within [src/services/apiServices.js](file:///c:/Users/sriha/OneDrive/画像/Desktop/Assignment_1/src/services/apiServices.js) or configure them via environment variables:
- **OpenWeatherMap API**: Create a free key at [OpenWeatherMap](https://openweathermap.org/)
- **NewsAPI**: Get a news key at [NewsAPI](https://newsapi.org/)
- **OMDB API**: Claim a free key at [OMDB API](https://www.omdbapi.com/)
