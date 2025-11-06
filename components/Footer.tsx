'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
  {/* Main Footer Content */}
  <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
    <div className="grid md:grid-cols-4 gap-8 md:gap-12 lg:gap-16">
      {/* Brand Section */}
      <div className="flex flex-col">
        <div className="mb-6">
          <h3 className="text-white text-xl font-bold">Catalyst Creative</h3>
          <p className="text-gray-400 text-sm mt-2">Transforming ideas into extraordinary experiences.</p>
        </div>
        <div className="flex gap-4 mt-6">
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300" aria-label="Facebook">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300" aria-label="Twitter">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 002.856-3.915 10 10 0 01-2.856.973 5 5 0 00-8.66 4.582 14.2 14.2 0 01-10.3-5.208 5 5 0 001.55 6.573 5 5 0 01-2.267-.616v.06a5 5 0 004.009 4.905 5 5 0 01-2.265.088 5 5 0 004.667 3.476 10 10 0 01-6.177 2.13 14.2 14.2 0 007.713 2.262c9.256 0 14.3-7.772 14.3-14.3 0-.218-.005-.435-.015-.65a10.2 10.2 0 002.5-2.6z"/></svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300" aria-label="Instagram">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/></svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300" aria-label="LinkedIn">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.81 0-9.728h3.554v1.375c.427-.659 1.191-1.595 2.897-1.595 2.117 0 3.704 1.385 3.704 4.362v5.586zM5.337 8.855c-1.144 0-1.915-.762-1.915-1.715 0-.953.77-1.715 1.958-1.715 1.187 0 1.914.762 1.939 1.715 0 .953-.752 1.715-1.982 1.715zm1.946 11.597H3.392V9.142h3.891v11.31zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg>
          </a>
        </div>
      </div>

      {/* Services Section */}
      <div>
        <h4 className="text-white text-lg font-semibold mb-6">Services</h4>
        <ul className="space-y-2">
          <li><a href="#services" className="text-gray-400 hover:text-white transition-colors duration-300">Brand Strategy</a></li>
          <li><a href="#services" className="text-gray-400 hover:text-white transition-colors duration-300">Design & Creative</a></li>
          <li><a href="#services" className="text-gray-400 hover:text-white transition-colors duration-300">Digital Solutions</a></li>
          <li><a href="#services" className="text-gray-400 hover:text-white transition-colors duration-300">Marketing</a></li>
          <li><a href="#services" className="text-gray-400 hover:text-white transition-colors duration-300">Consulting</a></li>
        </ul>
      </div>

      {/* Company Section */}
      <div>
        <h4 className="text-white text-lg font-semibold mb-6">Company</h4>
        <ul className="space-y-2">
          <li><a href="/" className="text-gray-400 hover:text-white transition-colors duration-300">Home</a></li>
          <li><a href="#about" className="text-gray-400 hover:text-white transition-colors duration-300">About Us</a></li>
          <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Our Work</a></li>
          <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Blog</a></li>
          <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Careers</a></li>
        </ul>
      </div>

      {/* Contact Section */}
      <div>
        <h4 className="text-white text-lg font-semibold mb-6">Get In Touch</h4>
        <div className="space-y-4">
          <div>
            <p className="text-gray-400 text-sm">Email</p>
            <a href="mailto:hello@catalystcreative.com" className="text-white hover:text-blue-400 transition-colors duration-300">hello@catalystcreative.com</a>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Phone</p>
            <a href="tel:+1234567890" className="text-white hover:text-blue-400 transition-colors duration-300">+1 (234) 567-890</a>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Location</p>
            <p className="text-white">San Francisco, CA</p>
          </div>
        </div>
      </div>
    </div>

    {/* Divider */}
    <div className="border-t border-gray-800 mt-12 pt-8">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <p className="text-gray-400 text-sm">© 2025 Catalyst Creative. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">Privacy Policy</a>
          <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">Terms of Service</a>
          <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">Cookie Policy</a>
        </div>
      </div>
    </div>
  </div>
</footer>
  );
}