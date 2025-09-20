"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

export default function Home() {
  // Efek untuk animasi teks
  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll('.fade-in');
      elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        const isVisible = (elementTop < window.innerHeight - 100) && (elementBottom > 0);
        
        if (isVisible) {
          element.classList.add('visible');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial state

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="overflow-hidden">
      {/* Hero Section dengan gradient modern */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900 z-0"></div>
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob dark:bg-purple-900 dark:opacity-20"></div>
        <div className="absolute top-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000 dark:bg-blue-900 dark:opacity-20"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/4 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000 dark:bg-pink-900 dark:opacity-20"></div>
        
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-16 pb-20 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="fade-in">
              <p className="text-sm uppercase tracking-widest text-foreground/60 mb-2">Portfolio · Teknik Informatika</p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                Faisal Nurhadi
              </h1>
              <p className="mt-4 text-foreground/80 leading-relaxed text-lg">
                Mahasiswa Teknik Informatika yang fokus pada pengembangan web modern. Tertarik pada frontend, UI/UX, dan performa aplikasi.
              </p>
              <div className="mt-8 flex items-center gap-4">
                <Link href="#projects" className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 text-sm font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
                  Lihat Proyek
                </Link>
                <a href="mailto:omidoy620@gmail.com" className="rounded-full border border-black/[.08] dark:border-white/[.16] px-6 py-3 text-sm font-medium hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] transition-all duration-300">
                  Kontak
                </a>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-foreground/70">
                {["Next.js", "Tailwind"].map((tech, index) => (
                  <span key={tech} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-black/[.08] dark:border-white/[.12] shadow-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative aspect-square md:aspect-[4/3] fade-in">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 transform rotate-3" />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/5 to-purple-500/5 transform -rotate-3" />
              <div className="relative z-10 h-full w-full flex items-center justify-center p-8">
                <div className="w-full h-full rounded-2xl overflow-hidden border-2 border-white/20 dark:border-gray-700/30 shadow-2xl">
                  <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center">
                    <div className="relative w-40 h-40">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full animate-pulse"></div>
                      <div className="absolute inset-4 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center">
                        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">FN</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-50/50 dark:bg-gray-900/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="fade-in flex items-end justify-between">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600 dark:from-gray-100 dark:to-gray-400">
              Proyek Pilihan
            </h2>
            <Link href="#" className="text-sm text-foreground/70 hover:text-foreground transition-colors duration-300 flex items-center group">
              Lihat semua
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                title: "Dashboard Akademik", 
                desc: "Dashboard ringkas untuk memantau nilai dan kehadiran.", 
                tag: "Next.js",
                color: "blue"
              },
              { 
                title: "Landing Page UMKM", 
                desc: "Situs promosi sederhana untuk brand lokal.", 
                tag: "Tailwind",
                color: "purple"
              },
            ].map((p, index) => (
              <article 
                key={p.title} 
                className={`fade-in group rounded-2xl bg-white dark:bg-gray-800 p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 backdrop-blur-sm`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className={`h-40 rounded-xl bg-gradient-to-br from-${p.color}-500/10 to-${p.color}-600/10 flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-white/20 dark:bg-black/20"></div>
                  <div className="relative z-10 w-16 h-16 bg-white dark:bg-gray-800 rounded-lg shadow-lg flex items-center justify-center">
                    <div className={`w-10 h-10 bg-${p.color}-500 rounded-md`}></div>
                  </div>
                </div>
                <h3 className="mt-5 font-bold text-lg tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{p.title}</h3>
                <p className="mt-2 text-sm text-foreground/70">{p.desc}</p>
                <span className={`mt-4 inline-block text-xs font-medium text-${p.color}-700 dark:text-${p.color}-300 bg-${p.color}-100 dark:bg-${p.color}-900/30 rounded-full px-3 py-1`}>{p.tag}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="fade-in text-3xl sm:text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600 dark:from-gray-100 dark:to-gray-400">
            Keahlian
          </h2>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {["HTML","CSS","PHP","JavaScript","React","Next.js","Tailwind","Laravel","Git"].map((s, index) => (
              <div 
                key={s} 
                className="fade-in rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-4 text-center shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 backdrop-blur-sm flex flex-col items-center justify-center gap-2 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-lg font-semibold text-gray-600 dark:text-gray-300">{s[0]}</span>
                </div>
                <span className="text-sm font-medium">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50/50 dark:bg-gray-900/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600 dark:from-gray-100 dark:to-gray-400">
                Tentang Saya
              </h2>
              <p className="mt-4 text-foreground/80 leading-relaxed text-lg">
                Saya adalah Faisal Nurhadi, mahasiswa Teknik Informatika yang antusias membangun antarmuka web yang rapi, responsif, dan berfokus pada pengalaman pengguna. Saya suka mengubah ide sederhana menjadi produk digital yang fungsional.
              </p>
              <div className="mt-8 flex gap-4">
                <div className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-lg">
                  <span className="block text-2xl font-bold">2+</span>
                  <span className="text-sm">Tahun Pengalaman</span>
                </div>
                <div className="bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200 px-4 py-2 rounded-lg">
                  <span className="block text-2xl font-bold">15+</span>
                  <span className="text-sm">Proyek Selesai</span>
                </div>
              </div>
            </div>
            <div className="fade-in relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-purple-400 rounded-2xl blur-lg opacity-20 group-hover:opacity-30 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
              <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700 h-full">
                <h3 className="font-bold text-lg mb-4">Pendidikan</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold">Teknik Informatika</h4>
                    <p className="text-sm text-foreground/70">Universitas Example</p>
                    <p className="text-sm text-foreground/60">2021 - Sekarang</p>
                  </div>
                  <div className="h-px bg-gray-100 dark:bg-gray-700"></div>
                  <div>
                    <h4 className="font-semibold">Web Development Bootcamp</h4>
                    <p className="text-sm text-foreground/70">Online Course</p>
                    <p className="text-sm text-foreground/60">2022</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="fade-in rounded-3xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 p-8 sm:p-12 shadow-xl border border-blue-100 dark:border-gray-700">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
              Mari Berkolaborasi
            </h2>
            <p className="mt-2 text-foreground/80 text-lg">Terbuka untuk magang, freelance, atau kolaborasi.</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a href="mailto:omidoy620@gmail.com" className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 text-sm font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                Email
              </a>
              <a href="https://linkedin.com" target="_blank" className="rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-6 py-3 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd" />
                </svg>
                LinkedIn
              </a>
              <a href="https://github.com/FaisalN6" target="_blank" className="rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-6 py-3 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-800 dark:text-white" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                </svg>
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      <style jsx global>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .fade-in {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .fade-in.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </main>
  );
}