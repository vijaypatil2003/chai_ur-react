import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-100 py-6 mt-10">
      <div className="container mx-auto text-center space-y-4">
        {/* Logo */}
        <Link to="/">
          <img
            src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png"
            alt="Logo"
            className="h-12 mx-auto"
          />
        </Link>

        {/* Navigation */}
        <nav className="space-x-6">
          <Link to="/" className="text-gray-600 hover:text-gray-900">
            Home
          </Link>
          <Link to="/about" className="text-gray-600 hover:text-gray-900">
            About
          </Link>
        </nav>

        {/* Social Links (using emojis for simplicity) */}
        <div className="space-x-4">
          <a
            href="https://github.com/hiteshchoudhary"
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
          >
            🐙 GitHub
          </a>
          <a href="#" className="hover:underline">
            💬 Discord
          </a>
          <a href="#" className="hover:underline">
            🐦 Twitter
          </a>
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Hitesh Choudhary. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
