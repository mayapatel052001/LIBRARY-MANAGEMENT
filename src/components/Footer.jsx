// src/components/Footer.jsx

import React from "react";

import {
  GraduationCap,
  Mail,
   CircleUserRound,
  Heart,
  GitBranch,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-slate-950 border-t border-slate-800 mt-12 overflow-hidden">

      {/* TOP GLOW */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-70"></div>

      {/* BLUR EFFECT */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[450px] h-[220px] bg-cyan-500/10 blur-3xl rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-12">

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-slate-800">

          {/* LEFT */}
          <div>

            <div className="flex items-center gap-4">

              {/* LOGO */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">

                <GraduationCap
                  className="text-white"
                  size={30}
                />
              </div>

              {/* TEXT */}
              <div>

                <h1 className="text-2xl font-bold text-white tracking-wide">
                  LibraryMS
                </h1>

                <p className="text-slate-400 text-sm mt-1">
                  Smart Library Management System
                </p>
              </div>
            </div>

            <p className="text-slate-500 text-sm leading-7 mt-6 max-w-sm">
              A modern platform to manage students, books,
              issue records, and returns efficiently with
              a clean dashboard experience.
            </p>
          </div>

          {/* CENTER */}
          <div>

            <h2 className="text-white text-lg font-semibold mb-5">
              Quick Links
            </h2>

            <div className="space-y-4">

              <p className="text-slate-400 hover:text-white transition cursor-pointer">
                Students Management
              </p>

              <p className="text-slate-400 hover:text-white transition cursor-pointer">
                Books Collection
              </p>

              <p className="text-slate-400 hover:text-white transition cursor-pointer">
                Issue Books
              </p>

              <p className="text-slate-400 hover:text-white transition cursor-pointer">
                Pending Returns
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div>

            <h2 className="text-white text-lg font-semibold mb-5">
              Contact
            </h2>

            <div className="space-y-4">

              {/* EMAIL */}
              <div className="flex items-center gap-3 text-slate-400 hover:text-white transition">

                <Mail size={18} />

                <span className="text-sm">
                  libraryms@gmail.com
                </span>
              </div>

              {/* GITHUB */}
              <div className="flex items-center gap-3 text-slate-400 hover:text-white transition cursor-pointer">

                <GitBranch size={18} />

                <span className="text-sm">
                  Github Repository
                </span>
              </div>

              {/* LINKEDIN */}
              <div className="flex items-center gap-3 text-slate-400 hover:text-white transition cursor-pointer">

                < CircleUserRound size={18} />

                <span className="text-sm">
                  Developer Profile
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-slate-500 text-sm text-center md:text-left">
            © 2026 LibraryMS. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-slate-500 text-sm">

            <span>Made with</span>

            <Heart
              size={15}
              className="text-red-500 fill-red-500"
            />

            <span>by Vaishnavi</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;