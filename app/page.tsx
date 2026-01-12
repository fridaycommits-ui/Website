
import Hero from '@/components/Hero';
import { Play, Instagram } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col gap-16 pb-16">
      <Hero />

      {/* Latest Videos Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
          <Play className="text-red-600" fill="currentColor" /> Latest on YouTube
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Placeholders for YouTube videos */}
          {[1, 2, 3].map((i) => (
            <div key={i} className="aspect-video bg-gray-200 dark:bg-gray-800 rounded-xl flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer shadow-sm border border-gray-100 dark:border-gray-700">
              <Play className="text-gray-400 w-12 h-12" />
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
          <Instagram className="text-pink-600" /> Instagram Reels
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Placeholders for Instagram posts */}
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-[9/16] bg-gray-200 dark:bg-gray-800 rounded-xl flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer shadow-sm border border-gray-100 dark:border-gray-700">
              <Instagram className="text-gray-400 w-8 h-8" />
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter / CTA Section */}
      <section className="bg-indigo-600 text-white py-20 mt-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Join the Inner Circle</h2>
          <p className="text-indigo-100 mb-8 text-lg">Get exclusive content, behind-the-scenes access, and early updates directly to your inbox.</p>
          <form className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
