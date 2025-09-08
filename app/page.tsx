"use client";
import { useState } from "react";
import Image from "next/image";
import {
  BellIcon,
  CalculatorIcon,
  CalendarIcon,
  ChatBubbleLeftIcon,
  HomeIcon,
  BriefcaseIcon,
  UserIcon,
  ListBulletIcon,
  ClipboardDocumentListIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowUpIcon,
} from "@heroicons/react/24/solid";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Home() {
  const [showCalendar, setShowCalendar] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
// Calendar setup
  const year = 2023;
  const month = 10; // November
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();

  const calendarCells = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    calendarCells.push({ day: prevMonthDays - i, isCurrentMonth: false });
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarCells.push({ day: i, isCurrentMonth: true });
  }
  while (calendarCells.length < 42) {
    calendarCells.push({
      day: calendarCells.length - (firstDay + daysInMonth) + 1,
      isCurrentMonth: false,
    });
  }

  // Sales Data for Chart
  const salesData = [
    { name: "Jan", purple: 400, green: 500, red: 300 },
    { name: "Feb", purple: 300, green: 400, red: 280 },
    { name: "Mar", purple: 1200, green: 1400, red: 850 },
    { name: "Apr", purple: 200, green: 300, red: 260 },
    { name: "May", purple: 800, green: 700, red: 500 },
    { name: "Jun", purple: 500, green: 600, red: 400 },
    { name: "Jul", purple: 1000, green: 1200, red: 900 },
    { name: "Aug", purple: 700, green: 800, red: 700 },
    { name: "Sep", purple: 600, green: 700, red: 400 },
  ];

  return (
    <main className="min-h-screen bg-gray-100 relative">
      {/* Top Header */}
          <header className="relative z-50">
      {/* Top Header */}
      <div className="bg-black text-white flex justify-between items-center px-4 py-3 md:px-16">
        {/* Logo */}
        <div className="flex items-center flex-shrink-0">
          <Image
            src="/logo.png"
            alt="Myxellia Logo"
            width={120}
            height={100}
            className="object-contain"
            priority
          />
        </div>

        {/* Desktop Icons */}
        <div className="hidden md:flex items-center space-x-4">
          <BellIcon className="w-7 h-7 cursor-pointer" />
          <CalculatorIcon className="w-7 h-7 cursor-pointer" />
          <CalendarIcon
            className="w-7 h-7 cursor-pointer"
            onClick={() => setShowCalendar(true)}
          />
          <ChatBubbleLeftIcon className="w-7 h-7 cursor-pointer" />

          <div className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center font-semibold cursor-pointer">
            D
          </div>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <button
            className="text-white focus:outline-none"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? (
              <XMarkIcon className="w-7 h-7" />
            ) : (
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Secondary Menu for Desktop */}
      <div className="hidden md:flex bg-white border-b border-gray-200 justify-between items-center px-16 py-3">
        <div className="flex items-center space-x-16">
          <div className="flex items-center space-x-2 px-3 py-1 bg-gray-100 rounded-lg cursor-pointer">
            <HomeIcon className="w-5 h-5" />
            <span className="font-medium">Dashboard</span>
          </div>
          <div className="flex items-center space-x-2 cursor-pointer hover:text-gray-700">
            <BriefcaseIcon className="w-5 h-5" />
            <span className="font-medium">Listings</span>
          </div>
          <div className="flex items-center space-x-2 cursor-pointer hover:text-gray-700">
            <UserIcon className="w-5 h-5" />
            <span className="font-medium">Users</span>
          </div>
          <div className="flex items-center space-x-2 cursor-pointer hover:text-gray-700">
            <ListBulletIcon className="w-5 h-5" />
            <span className="font-medium">Request</span>
          </div>
          <div className="flex items-center space-x-2 cursor-pointer hover:text-gray-700">
            <ClipboardDocumentListIcon className="w-5 h-5" />
            <span className="font-medium">Applications</span>
          </div>
        </div>

        <div className="w-72">
          <div className="relative">
            <input
              type="text"
              placeholder="Search listings, users here..."
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
            />
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white text-black shadow-lg flex flex-col space-y-4 p-4 md:hidden">
          <div className="flex items-center space-x-2 px-3 py-2 bg-gray-100 rounded-lg cursor-pointer">
            <HomeIcon className="w-5 h-5" />
            <span className="font-medium">Dashboard</span>
          </div>
          <div className="flex items-center space-x-2 cursor-pointer hover:text-gray-700">
            <BriefcaseIcon className="w-5 h-5" />
            <span className="font-medium">Listings</span>
          </div>
          <div className="flex items-center space-x-2 cursor-pointer hover:text-gray-700">
            <UserIcon className="w-5 h-5" />
            <span className="font-medium">Users</span>
          </div>
          <div className="flex items-center space-x-2 cursor-pointer hover:text-gray-700">
            <ListBulletIcon className="w-5 h-5" />
            <span className="font-medium">Request</span>
          </div>
          <div className="flex items-center space-x-2 cursor-pointer hover:text-gray-700">
            <ClipboardDocumentListIcon className="w-5 h-5" />
            <span className="font-medium">Applications</span>
          </div>

          {/* Mobile Search */}
          <div className="mt-2 w-full">
            <div className="relative">
              <input
                type="text"
                placeholder="Search listings, users here..."
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
              />
              <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>
      )}
    </header>

      {/* Main Content */}
      <div className="px-8 md:px-16 py-6">
        <h1 className="text-xl font-semibold mb-6">Welcome, Ahmed</h1>

        {/* Two Column Layout */}
        <div className="grid grid-cols-12 gap-6">
          {/* Left Column - Sales Overview */}
          <div className="col-span-12 md:col-span-8 bg-white p-4 md:p-6 rounded-xl shadow-sm">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
            <div>
              <h2 className="text-lg font-semibold">Sales Overview</h2>
              <p className="text-sm text-gray-500">
                Showing Overview Jan 2022 - Sep 2022
              </p>
            </div>
            <div className="flex flex-col items-end space-y-2 mt-3">
            <button className="px-4 md:px-6 py-2 mb-7 md:py-3 bg-white text-black border border-gray-300 rounded-[25px] text-sm font-medium shadow-sm hover:bg-gray-50">
              View Transactions
            </button>
            <div className="flex space-x-2 md:space-x-3 text-sm font-medium">
              <button className="px-2 py-1 md:px-3 md:py-1">1 Week</button>
              <button className="px-2 py-1 md:px-3 md:py-1">1 Month</button>
              <button className="px-2 py-1 md:px-3 md:py-1 rounded-lg bg-gray-200">
                1 Year
              </button>
            </div>
          </div>
          </div>

          <hr className="my-4 border-gray-200 -mx-4 md:-mx-6" />

          {/* Chart above stats on mobile */}
          <div className="grid grid-cols-12 gap-4 md:gap-6 items-stretch">
         
            {/* Chart */}
          <div className="col-span-12 lg:col-span-6 w-full -ml-[12px]">
          <ResponsiveContainer width="100%" height={180} minHeight={180}>
            <BarChart
              data={salesData}
              barCategoryGap="20%"
              margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis
                tickLine={false}
                tick={{ fontSize: 10 }}
                tickFormatter={(value) => {
                  if (value >= 1000000) return `₦${value / 1000000}m`;
                  if (value >= 1000) return `₦${value / 1000}k`;
                  return `₦${value}`;
                }}
              />
              <Tooltip formatter={(value) => `₦${value.toLocaleString()}`} />
              <Bar dataKey="purple" fill="#8b5cf6" radius={0} />
              <Bar dataKey="green" fill="#10b981" radius={0} />
              <Bar dataKey="red" fill="#ef4444" radius={0} />
            </BarChart>
          </ResponsiveContainer>
        </div>




            {/* Stats */}
            <div className="col-span-12 lg:col-span-6 grid grid-cols-2 gap-2 md:gap-4 mt-2 lg:mt-0">
              {[
                { amount: "₦120,000,000.00", label: "Total Inflow", change: "+2.5%", color: "text-purple-600" },
                { amount: "₦50,000,000.00", label: "MMR", change: "-1.2%", color: "text-green-600" },
                { amount: "₦200,000,000.00", label: "Commission Revenue", change: "+5.4%", color: "text-lime-500" },
                { amount: "₦100,000,000.00", label: "GMV", change: "+0.8%", color: "text-red-600" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="border border-gray-200 rounded-xl p-3 md:p-4 flex flex-col justify-between h-[70px] md:h-[95px]"
                >
                  <span className={`${item.color} font-bold text-sm md:text-lg truncate`}>
                    {item.amount}
                  </span>
                  <div className="mt-1 flex items-center space-x-1 text-[7px] md:text-xs font-bold">
                    <span className="text-black truncate">{item.label}</span>
                    <ArrowUpIcon
                      className={`w-3 h-3 ${
                        item.change.startsWith("-") ? "text-red-600 rotate-180" : "text-green-600"
                      }`}
                    />
                    <span
                      className={`font-semibold ${
                        item.change.startsWith("-") ? "text-red-600" : "text-green-600"
                      }`}
                    >
                      {item.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>


          {/* Right Column */}
          <div className="col-span-12 md:col-span-4 flex flex-col gap-6">
            {/* Top Section */}
            <div className="bg-white rounded-xl shadow-sm flex-1">
              <div className="flex justify-between items-center px-4 py-2 bg-gray-50 rounded-t-xl">
                <div className="flex items-center space-x-2">
                  <HomeIcon className="w-5 h-5 text-gray-600" />
                  <h2 className="text-sm font-semibold">Listing Overview</h2>
                </div>
                <button className="flex items-center text-sm font-medium text-purple-600 hover:text-purple-800">
                  View All
                  <ChevronRightIcon className="w-4 h-4 ml-1" />
                </button>
              </div>

              <hr className="border-gray-200" />

              <div className="grid grid-cols-3 gap-4 p-6 justify-center">
                <div>
                  <p className="text-sm text-black">Total</p>
                  <p className="text-[30px] font-bold">1.8K</p>
                </div>
                <div>
                  <p className="text-sm text-black">Active</p>
                  <p className="text-[30px] font-bold">80</p>
                </div>
                <div>
                  <p className="text-sm text-black">Archived</p>
                  <p className="text-[30px] font-bold">1K</p>
                </div>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="bg-white rounded-xl shadow-sm flex-1">
              <div className="flex justify-between items-center px-4 py-2 bg-gray-50 rounded-t-xl">
                <div className="flex items-center space-x-2">
                  <UserIcon className="w-5 h-5 text-gray-600" />
                  <h2 className="text-sm font-semibold">Users Overview</h2>
                </div>
                <button className="flex items-center text-sm font-medium text-purple-600 hover:text-purple-800">
                  View All
                  <ChevronRightIcon className="w-4 h-4 ml-1" />
                </button>
              </div>

              <hr className="border-gray-200" />

              <div className="grid grid-cols-3 gap-4 p-6 justify-center">
                <div>
                  <p className="text-sm text-black">Total</p>
                  <p className="text-[30px] font-bold">20.7K</p>
                </div>
                <div>
                  <p className="text-sm text-black">Riders</p>
                  <p className="text-[30px] font-bold">8.5k</p>
                </div>
                <div>
                  <p className="text-sm text-black">Subscribers</p>
                  <p className="text-[30px] font-bold">7.5k</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Three Images Horizontal Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { src: "/banner.png", topText: "MOST CLICKED", bottomText: "Urban Prime Plaza Premiere" },
            { src: "/banner1.png", topText: "MOST CLICKED", bottomText: "Urban Prime Plaza Premiere" },
            { src: "/banner2.png", topText: "MOST CLICKED", bottomText: "Urban Prime Plaza Premiere" },
          ].map((item, idx) => (
            <div key={idx} className="relative rounded-xl overflow-hidden shadow-lg">
              <Image
                src={item.src}
                alt={item.bottomText}
                width={500}
                height={300}
                className="w-full h-64 object-cover"
              />
              <div className="absolute left-4 bottom-4 text-white">
                <p className="text-xs font-semibold">{item.topText}</p>
                <p className="text-lg font-bold">{item.bottomText}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Sidebar Calendar */}
      <div
        className={`fixed top-0 right-0 h-full w-[350px] bg-black text-white shadow-xl transform transition-transform duration-300 z-50 ${
          showCalendar ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <div className="flex items-center space-x-2">
            <ChevronLeftIcon className="w-5 h-5 cursor-pointer" />
            <h2 className="font-semibold text-center flex-1">November 2023</h2>
            <ChevronRightIcon className="w-5 h-5 cursor-pointer" />
          </div>
          <XMarkIcon
            className="w-6 h-6 cursor-pointer"
            onClick={() => setShowCalendar(false)}
          />
        </div>

        <div className="flex-1 p-4 grid grid-cols-7 grid-rows-7 gap-2 text-center h-[calc(100%-64px)]">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="text-gray-400 text-sm font-medium">
              {day}
            </div>
          ))}

          {calendarCells.map((cell, i) => (
            <div
              key={i}
              className="flex items-center justify-center rounded-lg relative"
            >
              <div
                className={`w-8 h-8 flex items-center justify-center rounded-full text-sm ${
                  cell.isCurrentMonth
                    ? i === firstDay + 15
                      ? "bg-blue-600 text-white"
                      : "hover:bg-gray-800"
                    : "text-gray-500"
                }`}
              >
                {cell.day}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
