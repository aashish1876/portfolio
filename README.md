# M. Venkat Aashish Kumar - Portfolio

A modern, responsive portfolio website showcasing my projects, skills, and experience. Built with React, TypeScript, GSAP, and Framer Motion.

## 🌐 Live Demo

[View Portfolio](https://your-portfolio-url.com)

## ✨ Features

- **Smooth Native Scrolling** - Optimized for maximum performance and stability
- **GSAP Animations** - Beautiful scroll-triggered animations
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Modern UI/UX** - Clean, minimalist design with smooth transitions
- **Performance Optimized** - Fast loading and smooth interactions

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/aashish1876/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install --legacy-peer-deps
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🛠️ Technology Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **GSAP** - Animation library
- **Framer Motion** - Animation library
- **Tailwind CSS** - Styling (via CDN)

## 📁 Project Structure

```
portfolio/
├── components/
│   ├── sections/      # Page sections (Hero, About, Projects, etc.)
│   └── ui/            # Reusable UI components
├── App.tsx            # Main application component
├── index.tsx          # Entry point
└── vite.config.ts     # Vite configuration
```

## 🎨 Sections

- **Hero** - Introduction and main banner
- **About** - About me section
- **Projects** - Showcase of projects
- **Skills** - Technical skills
- **Contact** - Contact information
- **Connect** - Social links and collaboration

---

## 🌍 Plan My Trip

**AI-powered travel planning web application that helps you discover the best places, restaurants, accommodations, and local insights for any destination.**

**Tech Stack:** HTML5, CSS3, JavaScript, Google Gemini

### 📖 Overview

Plan My Trip is a comprehensive travel planning web application that leverages Google Gemini AI to provide personalized travel recommendations. Simply enter your destination, and get detailed information about places to visit, best restaurants, accommodations, local apps, and essential travel tips.

Built as a first-year project at KL University, this application demonstrates modern web development practices, API integration, and AI implementation.

### ✨ Features

#### 🔐 Authentication
- Google Sign-In integration using Google Identity Services
- Secure OAuth 2.0 authentication
- User profile creation and session management

#### 🎯 AI-Powered Recommendations
- **Places to Visit:** Top 8-12 must-visit tourist attractions with descriptions, best time to visit, photos, and Google Maps links
- **Food & Cuisine:** Famous local dishes, best restaurants with contact numbers, price ranges, and locations
- **Accommodations:** Budget, mid-range, and luxury hotels with facilities, prices, and contact information
- **Travel Tips:** Best season, ideal duration, local transport, safety tips, and cultural guidelines
- **Local Apps:** Essential apps for payments, food delivery, ride-sharing with download links

#### 🎨 User Experience
- Apple-inspired minimalist design
- Smooth animations and transitions
- Fully responsive (desktop, tablet, mobile)
- Loading states and error handling
- Skip intro functionality
- Change location feature

#### 📱 Mobile Responsive
- Touch-friendly interface
- Optimized for all screen sizes
- Support for portrait and landscape orientations
- Safe area support for notched devices

### 🚀 Getting Started

#### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection
- Google account for authentication
- JavaScript enabled

#### Installation

**Clone the repository:**
```bash
git clone https://github.com/aashish1876/plan-my-trip.git
cd plan-my-trip
```

**Open the application:**

*Option 1: Direct file opening*
- Simply open `index.html` in your web browser

*Option 2: Local server (recommended)*
```bash
# Using Python
python3 -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server -p 8000

# Using PHP
php -S localhost:8000
```
Then visit `http://localhost:8000` in your browser

**Configure Google Sign-In (if needed):**
- The app uses a pre-configured Google Client ID
- For production, you'll need to set up your own OAuth credentials in Google Cloud Console

### 💻 Technology Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Authentication:** Google Identity Services (OAuth 2.0)
- **AI Integration:** Google Gemini API (Gemini 2.0 Flash)
- **Storage:** LocalStorage for session management
- **Design:** Custom CSS with animations and responsive design

### 📁 Project Structure

```
plan-my-trip/
├── index.html          # Main HTML structure
├── style.css           # All styling and responsive design
├── script.js            # Application logic and API integration
└── README.md           # Project documentation
```

### 🎯 Usage

1. **Start the application** - Open `index.html` or run a local server
2. **Sign in** - Use your Google account to authenticate
3. **Complete profile** - Enter your name and date of birth
4. **Enter destination** - Provide Country, State, and City/Village
5. **Get recommendations** - Wait for AI to generate comprehensive travel plan
6. **Explore** - Browse places, restaurants, accommodations, and tips
7. **Change location** - Use "Change Location" button to explore other destinations

### 🔧 API Configuration

The application uses Google Gemini API for AI-powered recommendations.

#### Setting Up Your API Key

**IMPORTANT SECURITY NOTE:** Never commit API keys to version control. This application now requires users to provide their own API key for security.

**Get your API key:**
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key" or use an existing key
4. Copy your API key

**Enter your API key:**
- When you first use the application, a configuration modal will appear
- Enter your Google Gemini API key in the modal
- Your key will be stored locally in your browser (localStorage)
- The key is never shared or transmitted to any server except Google's API

**Security Best Practices:**
- Keep your API key private and never share it
- The key is stored locally in your browser only
- Consider using API key restrictions in Google Cloud Console
- Monitor your API usage regularly
- Regenerate your key if you suspect it's been compromised

**For Developers:** If you're deploying this application, each user must provide their own API key. For a production environment, consider implementing a backend service to handle API calls securely.

### 📸 Features in Detail

#### Places to Visit
- Detailed descriptions
- Best time to visit
- Contact information
- Photo links
- Google Maps integration

#### Restaurants & Food
- Local cuisine recommendations
- Restaurant names and locations
- Contact phone numbers
- Price ranges (budget/mid-range/luxury)
- Food and restaurant photos

#### Accommodations
- Categorized by budget level
- Hotel facilities
- Price per night
- Contact information
- Location details

#### Local Apps
- Payment apps (Paytm, PhonePe, GPay)
- Food delivery (Swiggy, Zomato)
- Ride-sharing (Uber, Ola)
- App Store and Google Play links

### 🎨 Design Philosophy

- **Minimalist:** Clean, Apple-inspired aesthetic
- **Dark Theme:** High contrast for better readability
- **Smooth Animations:** CSS-based transitions and transforms
- **Responsive:** Mobile-first approach with media queries
- **Accessible:** ARIA labels and keyboard navigation support

### 🛠️ Development

#### Key Functions
- `fetchTravelDataWithGemini()` - Fetches AI-powered travel recommendations
- `displayTravelResults()` - Renders travel data in beautiful card layouts
- `processGeminiResponse()` - Parses and validates AI responses
- `changeLocation()` - Allows users to explore different destinations

#### Error Handling
- API error handling with fallback mechanisms
- Model detection and retry logic
- User-friendly error messages
- Console logging for debugging

### 📱 Mobile App

Coming Soon! A native mobile app version is in development.

### 🔗 Links

- **Live Demo:** [plan-my-tripp.vercel.app](https://plan-my-tripp.vercel.app)
- **GitHub Repository:** [github.com/aashish1876/plan-my-trip](https://github.com/aashish1876/plan-my-trip)

### 👨‍💻 Developer

**Aashish Matta**

- 🏫 KL University (First Year)
- 📸 [Instagram](https://www.instagram.com/imyour._aash/)
- 💻 [GitHub](https://github.com/aashish1876)

### 📝 License

This project is created as a first-year academic project at KL University.

### 🤝 Contributing

This is a personal project, but suggestions and feedback are welcome!

### 🙏 Acknowledgments

- Google Gemini API for AI-powered recommendations
- Google Identity Services for authentication
- KL University for academic support

Made with ❤️ by Aashish Matta

Built as a first-year project to demonstrate web development, API integration, and AI implementation skills.

---

## 👨‍💻 About Me

**M. Venkat Aashish Kumar**

- 🏫 KL University (First Year)
- 📸 [Instagram](https://www.instagram.com/imyour._aash/)
- 💻 [GitHub](https://github.com/aashish1876)
- 📧 Email: aashishff2008@gmail.com

## 📝 License

This project is open source and available for personal and educational use.

## 🤝 Contributing

Suggestions and feedback are always welcome!

---

Made with ❤️ by Aashish Matta
