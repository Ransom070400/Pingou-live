import React from 'react';
import { Shield, Globe, Trophy, Smartphone, Users, Zap, Download, ExternalLink } from 'lucide-react';

// Supabase Image URLs
const HERO_IMAGE_URL = "https://cocozqaswhyugfbilbxk.supabase.co/storage/v1/object/public/Codex-Lab/piger.jpg";
const LOGO_IMAGE_URL = "https://cocozqaswhyugfbilbxk.supabase.co/storage/v1/object/public/Codex-Lab/white-Photoroom.png";

// Android app build (iOS coming soon)
const ANDROID_BUILD_URL = "https://expo.dev/accounts/ransom070/projects/pingou/builds/4c3ce3fd-55d0-4242-8c61-4d2c164c5a90";

// Logo Component for reusability
const Logo = ({ className = "w-8 h-8" }) => (
  <img 
    src={LOGO_IMAGE_URL} 
    alt="Pingou Logo" 
    className={`${className} object-contain`}
    onError={(e) => {
      e.target.style.display = 'none';
      e.target.nextElementSibling.style.display = 'block';
    }}
  />
);

// Header Component
const Header = () => (
  <header className="border-b border-gray-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Logo />
          <img 
            src={LOGO_IMAGE_URL} 
            alt="Pingou Logo Fallback" 
            className="w-8 h-8 object-contain hidden"
          />
          <span className="text-2xl font-bold">Pingou</span>
        </div>  
        <nav className="hidden md:flex space-x-8">
          <a href="#features" className="hover:text-gray-600 transition-colors duration-200">Features</a>
          <a href="#download" className="hover:text-gray-600 transition-colors duration-200">Download</a>
        </nav>
      </div>
    </div>
  </header>
);

// Hero Section Component
const HeroSection = () => (
  <section className="relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
      <div className="flex flex-col lg:flex-row items-center">
        {/* Left: Text */}
        <div className="w-full lg:w-1/2 text-center lg:text-left z-10">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            Networking,<br />
            <span className="bg-black text-white px-4 py-2 inline-block transform -rotate-1 hover:rotate-0 transition-transform duration-300">
              Reinvented.
            </span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 mb-12 max-w-3xl lg:max-w-xl leading-relaxed mx-auto lg:mx-0">
            One QR code, instant connections, and rewards for meeting people — powered by Sui.
          </p>
          
          {/* App Store Badges */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-16">
            <button
              disabled
              className="group bg-black text-white px-8 py-4 rounded-2xl flex items-center space-x-3 opacity-60 cursor-not-allowed relative"
            >
              <Smartphone className="w-6 h-6" />
              <div className="text-left">
                <div className="text-sm">Coming soon on</div>
                <div className="text-lg font-semibold">App Store</div>
              </div>
            </button>
            <a
              href={ANDROID_BUILD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group border-2 border-black text-black px-8 py-4 rounded-2xl flex items-center space-x-3 hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-105"
            >
              <Smartphone className="w-6 h-6" />
              <div className="text-left">
                <div className="text-sm">Get it on</div>
                <div className="text-lg font-semibold">Android</div>
              </div>
            </a>
          </div>
        </div>

        {/* Right: Hero Image */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative mt-16 lg:mt-0">
          <div className="relative">
            <img
              src={HERO_IMAGE_URL}
              alt="Networking Penguin"
              className="w-[400px] h-auto max-w-full rounded-3xl shadow-2xl border-4 border-white object-contain z-10 bg-gray-100"
              draggable={false}
              onError={(e) => {
                e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f3f4f6'/%3E%3Ctext x='200' y='150' text-anchor='middle' dominant-baseline='middle' font-family='Arial, sans-serif' font-size='18' fill='%23374151'%3EPingou Logo%3C/text%3E%3C/svg%3E";
              }}
            />
            {/* Floating Elements */}
            <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-black rounded-full animate-pulse z-0"></div>
            <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-700 z-0"></div>
            <div className="absolute bottom-1/4 left-1/6 w-3 h-3 bg-gray-600 rounded-full animate-pulse delay-1000 z-0"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Step Card Component
const StepCard = ({ icon: Icon, title, description, stepNumber, delay = "" }) => (
  <div className={`group bg-white p-8 rounded-3xl border hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${delay}`}>
    <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300">
      {Icon ? <Icon className="w-8 h-8 text-white" /> : (
        <>
          <Logo className="w-8 h-8" />
          <img 
            src={LOGO_IMAGE_URL} 
            alt="Pingou Logo Fallback" 
            className="w-8 h-8 object-contain hidden"
          />
        </>
      )}
    </div>
    <h3 className="text-2xl font-bold mb-4">{title}</h3>
    <p className="text-gray-600 text-lg leading-relaxed">{description}</p>
    <div className="mt-6 text-sm font-semibold text-gray-400">STEP {stepNumber}</div>
  </div>
);

// Onboarding Steps Section
const OnboardingSteps = () => (
  <section className="py-24 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold mb-4">Get Started in 3 Steps</h2>
        <p className="text-xl text-gray-600">Simple, fast, and secure onboarding</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        <StepCard 
          icon={Zap}
          title="Sign In Fast"
          description="Use zkLogin to join in seconds. No lengthy forms or complicated verification processes."
          stepNumber="01"
        />
        <StepCard 
          icon={Users}
          title="Create Your Profile"
          description="Add socials, wallet, and your .sui name. Build your digital identity in one place."
          stepNumber="02"
          delay="md:mt-8"
        />
        <StepCard 
          title="Scan & Earn"
          description="Exchange contact details and get Ping tokens. Turn every connection into a reward."
          stepNumber="03"
          delay="md:mt-16"
        />
      </div>
    </div>
  </section>
);

// Feature Card Component
const FeatureCard = ({ icon: Icon, title, description }) => (
  <div className="text-center group">
    <div className="w-24 h-24 bg-black rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
      <Icon className="w-12 h-12 text-white" />
    </div>
    <h3 className="text-2xl font-bold mb-4">{title}</h3>
    <p className="text-gray-600 text-lg leading-relaxed">{description}</p>
  </div>
);

// Features Section
const FeaturesSection = () => (
  <section className="py-24" id="features">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold mb-4">Why Choose Pingou?</h2>
        <p className="text-xl text-gray-600">Built for the future of networking</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        <FeatureCard 
          icon={Shield}
          title="🔒 Privacy First"
          description="Your data is secure with Walrus. We prioritize your privacy and give you full control over your information."
        />
        <FeatureCard 
          icon={Globe}
          title="🌐 Sui Name Service"
          description="Your name, your brand. Create a unique digital identity that represents you across the blockchain."
        />
        <FeatureCard 
          icon={Trophy}
          title="🏆 Leaderboard Fun"
          description="Turn networking into a game. Compete with friends and climb the leaderboards as you build connections."
        />
      </div>
    </div>
  </section>
);

// Call to Action Section
const CTASection = () => (
  <section className="py-24 bg-black text-white" id="download">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-4xl sm:text-5xl font-bold mb-6">
        Start building real<br />connections today.
      </h2>
      <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
        Join thousands of users who are already networking smarter with Pingou.
      </p>
      <a
        href={ANDROID_BUILD_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group bg-white text-black px-12 py-6 rounded-2xl text-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-3"
      >
        <Download className="w-6 h-6" />
        <span>Download for Android</span>
        <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
      </a>
    </div>
  </section>
);

// Footer Component
const Footer = () => (
  <footer className="bg-gray-50 border-t border-gray-200" id="about">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center space-x-2 mb-8 md:mb-0">
          <Logo />
          <img 
            src={LOGO_IMAGE_URL} 
            alt="Pingou Logo Fallback" 
            className="w-8 h-8 object-contain hidden"
          />
          <span className="text-2xl font-bold">Pingou</span>
        </div>
        <nav className="flex space-x-8">
          <a href="#about" className="text-gray-600 hover:text-black transition-colors duration-200">About</a>
          <a href="#privacy" className="text-gray-600 hover:text-black transition-colors duration-200">Privacy</a>
          <a href="#support" className="text-gray-600 hover:text-black transition-colors duration-200">Support</a>
        </nav>
      </div>
      <div className="border-t border-gray-200 mt-12 pt-8 text-center text-gray-500">
        <p>&copy; 2025 Pingou. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

// Main App Component
function App() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Header />
      <HeroSection />
      <OnboardingSteps />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </div>
  );
}

export default App;