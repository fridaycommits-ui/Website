
"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1 className="text-4xl md:text-5xl font-bold mb-8">My Story</h1>
                <div className="prose prose-lg dark:prose-invert text-gray-600 dark:text-gray-300">
                    <p className="mb-6">
                        Hi, I'm the Creator. My journey began with a simple camera and a passion for storytelling.
                        Over the years, I've dedicated myself to building a community centered around creativity,
                        tech, and personal growth.
                    </p>
                    <p className="mb-6">
                        Everything I create is driven by the desire to inspire others to pursue their passions
                        and build something meaningful. From YouTube tutorials to daily Instagram insights,
                        my goal is to provide value and entertainment in equal measure.
                    </p>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-20"
            >
                <h2 className="text-3xl md:text-4xl font-bold mb-8">Community Vision</h2>
                <div className="bg-indigo-50 dark:bg-gray-900 border border-indigo-100 dark:border-gray-800 rounded-2xl p-8">
                    <p className="text-xl italic text-gray-700 dark:text-gray-300">
                        "We believe in a world where everyone has the tools and confidence to create.
                        Our community is a safe harbor for thinkers, doers, and dreamers."
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
