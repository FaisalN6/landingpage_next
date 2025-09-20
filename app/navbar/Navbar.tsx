"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled 
          ? "bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-700/50 shadow-sm" 
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link 
            href="/" 
            className="font-bold tracking-tight text-xl bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 transition-all duration-300 hover:scale-105"
          >
            Faisal<span className="text-foreground/80">Nurhadi</span>
            <span className="text-xs font-normal bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 px-2 py-1 rounded-full ml-2 align-super hidden sm:inline-block">
              TI
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            {[
              { name: "About", href: "#about" },
              { name: "Projects", href: "#projects" },
              { name: "Skills", href: "#skills" },
              { name: "Contact", href: "#contact" }
            ].map((item, index) => (
              <Link 
                key={item.name}
                href={item.href}
                className="relative group font-medium text-foreground/70 hover:text-foreground transition-colors duration-300"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
            
            <Link
              href="#contact"
              className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2.5 text-sm font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl flex items-center gap-2 group"
            >
              <span>Hire Me</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </nav>

          <button
            aria-label="Toggle Menu"
            onClick={() => setIsOpen((v) => !v)}
            className={`md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md transition-all duration-300 ${
              isOpen 
                ? "bg-gray-100 dark:bg-gray-800" 
                : "bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
            }`}
          >
            <div className="relative w-5 h-5 transform transition-all duration-300">
              <span className={`absolute h-0.5 w-5 bg-current transform transition-all duration-300 ${
                isOpen ? "rotate-45 top-2" : "top-1"
              }`}></span>
              <span className={`absolute h-0.5 w-5 bg-current transform transition-all duration-300 ${
                isOpen ? "opacity-0" : "top-2"
              }`}></span>
              <span className={`absolute h-0.5 w-5 bg-current transform transition-all duration-300 ${
                isOpen ? "-rotate-45 top-2" : "top-3"
              }`}></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
        isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
      }`}>
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-t border-gray-200/50 dark:border-gray-700/50 mx-auto px-4 py-4 flex flex-col gap-3 text-sm">
          {[
            { name: "About", href: "#about" },
            { name: "Projects", href: "#projects" },
            { name: "Skills", href: "#skills" },
            { name: "Contact", href: "#contact" }
          ].map((item) => (
            <Link 
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="py-2 px-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-300 font-medium"
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="mt-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2.5 text-center font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
          >
            Hire Me
          </Link>
        </div>
      </div>
    </header>
  );
}