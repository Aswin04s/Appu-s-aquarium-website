// App.js
import React from "react";

// Header Component
function Header() {
  return (
    <header className="bg-white shadow flex justify-between items-center px-8 py-4">
      <div className="flex items-center space-x-2">
        <span className="text-blue-600 text-2xl font-bold">☰</span>
        <span className="text-blue-600 font-bold text-xl">Appu's Aquarium</span>
      </div>
      <nav>
        <ul className="flex space-x-6 text-gray-800">
          <li><a href="#home" className="hover:text-blue-600">Home</a></li>
          <li><a href="#products" className="hover:text-blue-600">Products</a></li>
          <li><a href="#services" className="hover:text-blue-600">Services</a></li>
          <li><a href="#about" className="hover:text-blue-600">About</a></li>
          <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
        </ul>
      </nav>
      <div>
        <span className="bg-blue-600 text-white px-2 py-1 rounded-full">0</span>
      </div>
    </header>
  );
}

// Hero Section
function HeroSection() {
  return (
    <section id="home" className="flex flex-wrap bg-teal-600 bg-opacity-90 py-16 px-8 items-center justify-between">
      <div className="w-full md:w-1/2 text-white">
        <h1 className="text-4xl font-bold mb-4">Dive Into the World of Aquariums</h1>
        <p className="mb-6">Discover premium fish, aquariums, and accessories. Create your underwater paradise with our expert guidance and quality products.</p>
        <div className="flex space-x-4">
          <a href="#products">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded cursor-pointer transition">
              Shop Now
            </button>
          </a>
          <a href="#services">
            <button className="bg-white hover:bg-gray-200 text-teal-600 px-4 py-2 rounded border cursor-pointer transition">
              Our Services
            </button>
          </a>
        </div>
      </div>
      <div className="w-full md:w-1/2 flex justify-center mt-8 md:mt-0">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
          alt="Aquarium"
          className="rounded-xl h-64 object-cover shadow-lg"
        />
      </div>
    </section>
  );
}

// Product Categories
function ProductCategories() {
  return (
    <section id="products" className="py-16 px-8 bg-white">
      <h2 className="text-3xl font-bold text-center text-blue-600 mb-8">Our Product Categories</h2>
      <div className="flex flex-wrap justify-center gap-8">
        <div className="w-60 bg-gray-100 p-4 rounded shadow text-center">
          <img src="https://images.pexels.com/photos/128756/pexels-photo-128756.jpeg" alt="Tropical Fish" className="h-32 w-full object-cover rounded" />
          <h3 className="mt-4 font-semibold text-gray-800">Tropical Fish</h3>
          <p className="text-gray-600 mb-3">Colorful and exotic fish species</p>
          <button className="bg-teal-600 text-white px-3 py-1 rounded cursor-pointer hover:bg-teal-700 transition">Browse Fish</button>
        </div>
        <div className="w-60 bg-gray-100 p-4 rounded shadow text-center">
          <img src="https://images.pexels.com/photos/357601/pexels-photo-357601.jpeg" alt="Aquarium Tank" className="h-32 w-full object-cover rounded" />
          <h3 className="mt-4 font-semibold text-gray-800">Aquariums & Tanks</h3>
          <p className="text-gray-600 mb-3">Glass and acrylic aquariums</p>
          <button className="bg-green-500 text-white px-3 py-1 rounded cursor-pointer hover:bg-green-700 transition">Browse Tanks</button>
        </div>
        <div className="w-60 bg-gray-100 p-4 rounded shadow text-center">
          <img src="https://images.pexels.com/photos/128756/pexels-photo-128756.jpeg" alt="Equipment" className="h-32 w-full object-cover rounded" />
          <h3 className="mt-4 font-semibold text-gray-800">Equipment</h3>
          <p className="text-gray-600 mb-3">Filters, pumps, and lighting</p>
          <button className="bg-blue-800 text-white px-3 py-1 rounded cursor-pointer hover:bg-blue-900 transition">Browse Equipment</button>
        </div>
        <div className="w-60 bg-gray-100 p-4 rounded shadow text-center">
          <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb" alt="Accessories" className="h-32 w-full object-cover rounded" />
          <h3 className="mt-4 font-semibold text-gray-800">Accessories</h3>
          <p className="text-gray-600 mb-3">Decorations and plants</p>
          <button className="bg-purple-600 text-white px-3 py-1 rounded cursor-pointer hover:bg-purple-800 transition">Browse Accessories</button>
        </div>
      </div>
    </section>
  );
}

// Services Section
function Services() {
  return (
    <section id="services" className="py-16 px-8 bg-gray-100">
      <h2 className="text-3xl font-bold text-center text-blue-600 mb-8">Our Services</h2>
      <div className="flex flex-wrap gap-8 justify-center">
        <div className="w-80 bg-white rounded shadow p-6 text-center">
          <div className="text-blue-500 text-3xl mb-4">⚙️</div>
          <h3 className="font-semibold text-gray-800 mb-2">Tank Setup</h3>
          <p className="text-gray-600 mb-4">Complete aquarium setup service including equipment installation and cycling.</p>
          <ul className="text-left list-disc pl-4 text-gray-700">
            <li>Equipment installation</li>
            <li>Water cycling</li>
            <li>Initial stocking guidance</li>
          </ul>
        </div>
        <div className="w-80 bg-white rounded shadow p-6 text-center">
          <div className="text-green-500 text-3xl mb-4">🔧</div>
          <h3 className="font-semibold text-gray-800 mb-2">Maintenance</h3>
          <p className="text-gray-600 mb-4">Regular maintenance services to keep your aquarium healthy and beautiful.</p>
          <ul className="text-left list-disc pl-4 text-gray-700">
            <li>Water testing & changes</li>
            <li>Filter cleaning</li>
            <li>Algae removal</li>
          </ul>
        </div>
        <div className="w-80 bg-white rounded shadow p-6 text-center">
          <div className="text-blue-400 text-3xl mb-4">💬</div>
          <h3 className="font-semibold text-gray-800 mb-2">Consultation</h3>
          <p className="text-gray-600 mb-4">Expert advice and consultation for all your aquarium needs and questions.</p>
          <ul className="text-left list-disc pl-4 text-gray-700">
            <li>Fish compatibility</li>
            <li>Problem diagnosis</li>
            <li>Upgrade planning</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

// About Section
function About() {
  return (
    <section id="about" className="py-16 px-8 bg-white flex flex-wrap items-center">
      <div className="w-full md:w-1/2 mb-8 md:mb-0">
        <h2 className="text-3xl font-bold text-blue-600 mb-4">About Appu's Aquarium</h2>
        <p className="mb-2 text-gray-800">
          For over 15 years, Appu's Aquarium has been the trusted destination for aquarium enthusiasts across the region.
        </p>
        <p className="mb-4 text-gray-800">
          We specialize in providing high-quality fish, equipment, and expert advice to help you create and maintain beautiful aquatic environments. Our team of marine biologists and aquarium specialists are passionate about sharing their knowledge and helping you succeed.
        </p>
        <ul className="mb-4 space-y-2 text-lg text-blue-700">
          <li>15+ Years Experience</li>
          <li>500+ Fish Species</li>
          <li>5000+ Happy Customers</li>
          <li>24/7 Support</li>
        </ul>
        <a href="#contact">
          <button className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-700 transition">Get in Touch</button>
        </a>
      </div>
      <div className="w-full md:w-1/2 flex justify-center">
        <img
          src="https://images.unsplash.com/photo-1518717758536-85ae29035b6d"
          alt="Shop"
          className="rounded-xl h-64 object-cover shadow-lg"
        />
      </div>
    </section>
  );
}

// Contact Form Section
function ContactForm() {
  return (
    <section id="contact" className="py-16 px-8 bg-gray-100 flex flex-col items-center">
      <h2 className="text-3xl font-bold text-blue-600 mb-6">Contact Us</h2>
      <form
        className="bg-white p-8 rounded shadow-lg w-full max-w-lg" method="post"
        action="http://localhost:8080/aquarium/contact"    
        
      >
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            placeholder="Your Name"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            placeholder="Your Email"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="email">Phone No</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            placeholder="Your Email"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            required
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            rows="4"
            placeholder="How can we help?"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded cursor-pointer transition"
        >
          Send Message
        </button>
      </form>
    </section>

  );
}

// App Root
function App() {
  return (
    <main className="font-sans">
      <Header />
      <HeroSection />
      <ProductCategories />
      <Services />
      <About />
      <ContactForm />
    </main>
  );
}

export default App;
