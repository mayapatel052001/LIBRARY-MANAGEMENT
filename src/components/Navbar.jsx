import React, { useState } from "react";
import { NavLink } from "react-router-dom";

import {
  Menu,
  X,
  GraduationCap,
  LayoutDashboard,
  BookMarked,
  BookOpenCheck,
  Clock3,
} from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navItems = [
    {
      name: "Students",
      path: "/",
      icon: <LayoutDashboard size={18} />,
    },

    {
      name: "Books",
      path: "/books",
      icon: <BookMarked size={18} />,
    },

    {
      name: "Issue Book",
      path: "/issue-book",
      icon: <BookOpenCheck size={18} />,
    },

    {
      name: "Pending Books",
      path: "/pending-books",
      icon: <Clock3 size={18} />,
    },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-slate-950 border-b border-slate-800 shadow-lg">

      <div className="max-w-7xl mx-auto px-6">

        {/* NAVBAR */}
        <div className="h-20 flex items-center justify-between">

          {/* LEFT SIDE */}
          <div className="flex items-center">

            {/* LOGO */}
            <div className="flex items-center gap-4">

              {/* LOGO ICON */}
              <div className="relative">

                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">

                  <GraduationCap
                    className="text-white"
                    size={30}
                  />
                </div>

                {/* GLOW */}
                <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-20 rounded-2xl"></div>
              </div>

              {/* LOGO TEXT */}
              <div>

                <h1 className="text-2xl font-bold text-white tracking-wide">
                  LibraryMS
                </h1>

                <p className="text-[11px] uppercase tracking-[4px] text-slate-400 mt-1">
                  Management System
                </p>
              </div>
            </div>

            {/* DESKTOP MENU */}
            <div className="hidden lg:flex items-center gap-3 ml-20">

              {navItems.map((item, index) => (
                <NavLink
                  key={index}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-7 py-3 rounded-xl text-[15px] font-semibold transition-all duration-300 ${
                      isActive
                        ? "bg-slate-800 text-white shadow-md"
                        : "text-slate-300 hover:bg-slate-900 hover:text-white"
                    }`
                  }
                >
                  {item.icon}

                  <span>{item.name}</span>
                </NavLink>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4">

            {/* ADMIN PROFILE */}
            <div className="hidden md:flex items-center gap-4 bg-slate-900 border border-slate-800 px-4 py-2 rounded-2xl">

              {/* AVATAR */}
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white text-lg font-bold shadow-lg">
                V
              </div>

              {/* INFO */}
              <div>
                <h3 className="text-base font-semibold text-white">
                  Vaishnavi
                </h3>

                <p className="text-sm text-slate-400">
                  Admin
                </p>
              </div>
            </div>

            {/* MOBILE BUTTON */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden bg-slate-800 hover:bg-slate-700 text-white p-3 rounded-xl transition"
            >
              {open ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-950 px-6 py-5 space-y-3">

          {navItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-5 py-4 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? "bg-slate-800 text-white"
                    : "text-slate-300 hover:bg-slate-900 hover:text-white"
                }`
              }
            >
              {item.icon}

              {item.name}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;