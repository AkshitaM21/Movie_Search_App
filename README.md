# 🎬 Movie Search App

A **React + Vite** app to search for movies using the [OMDb API](https://www.omdbapi.com/).  
The app displays:

- 🎞 Movie Poster  
- 🎬 Movie Title  
- 📅 Release Year  

It features a **dark-themed, responsive, and minimal UI**, making it look modern and user-friendly.

---

## 🚀 Features
- Search for any movie by its title.
- Displays only **Poster, Title, and Release Year** for simplicity.
- Dark-themed responsive design for all screen sizes.
- Clean, simple, and optimized React code using `useState` and `fetch`.

---

## 🛠️ Tech Stack
- **Frontend:** React + Vite  
- **Styling:** CSS  
- **API:** [OMDb API](https://www.omdbapi.com/)

---

## 🎨 Demo Screenshot

## Movie Search Page
![Movie Search Page](ss1.png)

### Movie Details Page
![Movie Details Page](ss2.png)

---

## 🚀 Deploy to Vercel

This project is optimized for deployment on Vercel. Follow these steps:

### Prerequisites
1. Get a free API key from [OMDb API](http://www.omdbapi.com/apikey.aspx)
2. Have a Vercel account ([Sign up here](https://vercel.com))

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Fork this repository** to your GitHub account
2. **Connect to Vercel:**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "New Project"
   - Import your forked repository
3. **Configure Environment Variables:**
   - In the deployment setup, add environment variable:
     - `VITE_OMDB_KEY` = your OMDb API key
4. **Deploy:**
   - Click "Deploy"
   - Your app will be live in minutes!

### Option 2: Deploy via Vercel CLI

1. **Clone and setup:**
   ```bash
   git clone <your-repo-url>
   cd movie-search-app
   npm install
   ```

2. **Setup environment variables:**
   ```bash
   cp .env.example .env.local
   # Edit .env.local and add your OMDb API key
   ```

3. **Install Vercel CLI and deploy:**
   ```bash
   npm install -g vercel
   vercel
   ```

4. **Add environment variables to Vercel:**
   ```bash
   vercel env add VITE_OMDB_KEY
   # Enter your OMDb API key when prompted
   ```

5. **Redeploy with environment variables:**
   ```bash
   vercel --prod
   ```

### Environment Variables

This app requires one environment variable:

- `VITE_OMDB_KEY`: Your OMDb API key (get it [here](http://www.omdbapi.com/apikey.aspx))

### Local Development

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd movie-search-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Setup environment variables:**
   ```bash
   cp .env.example .env.local
   # Edit .env.local and add your OMDb API key
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   - Go to `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📝 Project Structure

```
movie-search-app/
├── public/           # Static assets
├── src/             
│   ├── App.jsx      # Main application component
│   ├── App.css      # Application styles
│   ├── main.jsx     # Application entry point
│   └── index.css    # Global styles
├── vercel.json      # Vercel deployment configuration
├── .env.example     # Environment variables template
└── package.json     # Dependencies and scripts
```

---

## 🔧 Configuration Files

- **`vercel.json`**: Configures Vercel deployment settings
- **`.env.example`**: Template for required environment variables
- **`vite.config.js`**: Vite build configuration

---


