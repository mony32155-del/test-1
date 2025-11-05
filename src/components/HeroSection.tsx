"use client";

import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { useState } from "react";

export interface HeroContent {
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  imageUrl: string;
  imageAlt: string;
}

export default function HeroSection({
  title,
  subtitle,
  description,
  ctaText,
  imageUrl,
  imageAlt,
}: HeroContent) {
  const [imgSrc, setImgSrc] = useState(imageUrl);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-800 transition-colors duration-500 flex flex-col">
      <div className="w-full max-w-7xl mx-auto my-8">
        <div
          className="flex flex-col lg:flex-row shadow-2xl rounded-3xl overflow-hidden 
          bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 transition-all duration-500"
        >
          {/* Content Section */}
          <div className="lg:w-1/2 p-8 md:p-16 flex flex-col justify-center order-2 lg:order-1">
            <p className="text-sm font-semibold uppercase tracking-widest mb-2 text-indigo-600 dark:text-indigo-400">
              {subtitle}
            </p>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight text-gray-900 dark:text-slate-50">
              {title}
            </h1>

            <p className="text-lg mb-8 text-gray-600 dark:text-slate-300">
              {description}
            </p>

            <button
              className="self-start flex items-center justify-center space-x-2 px-8 py-4 rounded-xl font-bold text-lg
              transition duration-300 transform hover:scale-[1.03] hover:-translate-y-0.5
              bg-indigo-600 text-white shadow-xl shadow-indigo-500/50 hover:bg-indigo-700
              dark:bg-indigo-500 dark:text-white dark:shadow-indigo-500/30 dark:hover:bg-indigo-600
              focus:outline-none focus:ring-4 focus:ring-indigo-500/50 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
            >
              <span>{ctaText}</span>
              <ChevronRight className="w-5 h-5 ml-1" />
            </button>
          </div>

          {/* Image Section */}
          <div className="lg:w-1/2 relative min-h-64 order-1 lg:order-2">
            <Image
              src={imgSrc}
              alt={imageAlt}
              width={1200}
              height={800}
              className="absolute inset-0 w-full h-full object-cover transition duration-500 hover:scale-[1.02]"
              onError={() => setImgSrc("./next.svg")}
            />

            <div className="absolute inset-0 bg-radial-to-t from-slate-900/50 lg:from-transparent"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
