"use client";

import { motion } from "framer-motion";
import { useFormspark } from "@formspark/use-formspark";
import { useState } from "react";

const FORMSPARK_FORM_ID = "zgMztAu58"; // Replace with your actual Formspark ID

export default function Contact() {
    const [submit, submitting] = useFormspark({
        formId: FORMSPARK_FORM_ID,
    });

    const [message, setMessage] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        // Gather form data
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        console.log("Submitting form data:", data);

        try {
            // Debugging: Direct fetch to inspect response
            const response = await fetch(`https://submit-form.com/${FORMSPARK_FORM_ID}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                const errorDetail = response.status === 500 ? "Check your Formspark ID" : response.statusText;
                throw new Error(`Server error (${response.status}): ${errorDetail}`);
            }

            // const result = JSON.parse(resultText); // If needed
            setIsSuccess(true);
            setMessage("Thanks for reaching out! I'll get back to you shortly.");
        } catch (err: any) {
            console.error("Form submission error:", err);
            setError(err.message || "Failed to submit. Please try again.");
        }
    };

    return (
        <div id="contact" className="min-h-screen bg-black text-white pt-24 px-6 md:px-20 pb-20">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

                {/* Info Section */}
                <section className="space-y-8">
                    <div>
                        <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-600 mb-6">
                            Get in Touch
                        </h1>
                        <p className="text-xl text-gray-400 leading-relaxed">
                            I’m open to <span className="text-white">internships, collaborations, research opportunities</span>,
                            and freelance projects related to AI, data science, and web development.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                            <h3 className="text-gray-500 uppercase tracking-wider text-sm mb-1">Email</h3>
                            <p className="text-xl md:text-2xl font-medium">sankeerthcv76@gmail.com</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <a href="https://www.linkedin.com/in/sankeerth-c-v-thayyineri" target="_blank" rel="noopener noreferrer" className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-blue-600/20 hover:border-blue-500/50 transition-all group">
                                <h3 className="text-gray-500 uppercase tracking-wider text-sm mb-1 group-hover:text-blue-400">LinkedIn</h3>
                                <p className="text-lg truncate">in/sankeerth-c-v-thayyineri</p>
                            </a>

                            <a href="https://github.com/SANKEERTH-CV" target="_blank" rel="noopener noreferrer" className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-purple-600/20 hover:border-purple-500/50 transition-all group">
                                <h3 className="text-gray-500 uppercase tracking-wider text-sm mb-1 group-hover:text-purple-400">GitHub</h3>
                                <p className="text-lg">github.com/SANKEERTH-CV</p>
                            </a>
                        </div>

                        <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                            <h3 className="text-gray-500 uppercase tracking-wider text-sm mb-1">Location</h3>
                            <p className="text-xl">India 🇮🇳</p>
                        </div>
                    </div>

                    <blockquote className="text-2xl font-serif italic text-gray-500 border-l-4 border-white/20 pl-6 py-2">
                        “Building intelligent systems that turn data into impactful solutions.” 🚀
                    </blockquote>
                </section>

                {/* Form Section */}
                <section className="bg-neutral-900/50 p-8 md:p-12 rounded-3xl border border-white/10 relative overflow-hidden">
                    {isSuccess ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex flex-col items-center justify-center h-full text-center space-y-4"
                        >
                            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center text-green-500 text-3xl">
                                ✓
                            </div>
                            <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                            <p className="text-gray-400">{message}</p>
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {error && (
                                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm">
                                    {error}
                                </div>
                            )}
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium text-gray-400 ml-1">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-white/50 focus:ring-1 focus:ring-white/50 transition-all"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium text-gray-400 ml-1">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-white/50 focus:ring-1 focus:ring-white/50 transition-all"
                                    placeholder="sankeerthcv76@gmail.com"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-medium text-gray-400 ml-1">Subject</label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    required
                                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-white/50 focus:ring-1 focus:ring-white/50 transition-all"
                                    placeholder="Project Collaboration"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-gray-400 ml-1">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={5}
                                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-white/50 focus:ring-1 focus:ring-white/50 transition-all resize-none"
                                    placeholder="Tell me about your project..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
                            >
                                <span className={`relative z-10 ${submitting ? 'opacity-0' : 'opacity-100'}`}>Send Message</span>
                                {submitting && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                                    </div>
                                )}
                            </button>
                        </form>
                    )}
                </section>

            </div>
        </div>
    );
}
