
"use client";

import { motion } from "framer-motion";
import { Youtube, Instagram, Send, Disc, Mail } from "lucide-react";
import Link from "next/link";

const communities = [
    {
        name: "YouTube",
        description: "Long-form tutorials, vlogs, and deep dives.",
        icon: Youtube,
        href: "https://youtube.com",
        color: "bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30",
    },
    {
        name: "Instagram",
        description: "Daily updates, behind the scenes, and reels.",
        icon: Instagram,
        href: "https://instagram.com",
        color: "bg-pink-50 text-pink-600 hover:bg-pink-100 dark:bg-pink-900/20 dark:text-pink-400 dark:hover:bg-pink-900/30",
    },
    {
        name: "Telegram",
        description: "Direct announcements and community chat.",
        icon: Send,
        href: "https://telegram.org",
        color: "bg-blue-50 text-blue-500 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:hover:bg-blue-900/30",
    },
    {
        name: "Discord",
        description: "Voice chats, collaboration, and hangouts.",
        icon: Disc,
        href: "https://discord.com",
        color: "bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-900/20 dark:text-indigo-400 dark:hover:bg-indigo-900/30",
    },
];

export default function Community() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-bold mb-4">Join Our Community</h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">Connect with us on your favorite platforms.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {communities.map((item, index) => (
                    <motion.div
                        key={item.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                        <Link
                            href={item.href}
                            target="_blank"
                            className={`block p-6 rounded-2xl border border-transparent transition-all ${item.color}`}
                        >
                            <div className="flex items-center gap-4">
                                <item.icon size={32} />
                                <div>
                                    <h3 className="text-xl font-bold">{item.name}</h3>
                                    <p className="opacity-80 text-sm">{item.description}</p>
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>

            <div className="mt-16 text-center">
                <h3 className="text-2xl font-bold mb-6">For Brand Collaborations</h3>
                <a
                    href="mailto:business@example.com"
                    className="inline-flex items-center gap-2 px-8 py-3 bg-gray-900 dark:bg-white text-white dark:text-black rounded-full font-bold hover:opacity-80 transition-opacity"
                >
                    <Mail size={20} />
                    business@example.com
                </a>
            </div>
        </div>
    );
}
