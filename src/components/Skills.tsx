export default function Skills() {
    const skillCategories = [
        {
            title: "Programming Languages",
            skills: ["Python (AI, ML, Backend)", "JavaScript / TypeScript", "C (Core Concepts)"]
        },
        {
            title: "Web Development",
            skills: [
                "Backend: Django, DRF",
                "Frontend: HTML, CSS, React, Next.js",
                "Databases: SQLite, PostgreSQL, Firebase",
                "Auth: Firebase Auth, Django Auth",
                "Real-Time: Firebase Realtime DB"
            ]
        },
        {
            title: "AI & Data Science",
            skills: [
                "Machine Learning Fundamentals",
                "Data Preprocessing & Feature Eng.",
                "NLP (Text Classification, Chatbots)",
                "LLM Integration (OpenChat, Groq)",
                "AI Agents & Automation",
                "Model Evaluation"
            ]
        },
        {
            title: "Tools & Platforms",
            skills: ["Git & GitHub", "Firebase", "Ollama (Local LLM)", "Google AI Studio", "VS Code", "Linux & Windows"]
        },
        {
            title: "Soft Skills",
            skills: ["Analytical Thinking", "Problem Solving", "Self-learning Mindset", "Project Planning", "Technical Communication"]
        }
    ];

    return (
        <div id="skills" className="min-h-screen bg-black text-white pt-24 px-6 md:px-20">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-bold mb-16 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
                    Skills & Expertise
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skillCategories.map((cat, idx) => (
                        <div
                            key={idx}
                            className="bg-neutral-900/50 p-8 rounded-2xl border border-white/5 hover:border-white/20 transition-all hover:-translate-y-1 duration-300"
                        >
                            <h3 className="text-2xl font-bold mb-6 text-white border-b border-white/10 pb-4">{cat.title}</h3>
                            <ul className="space-y-3">
                                {cat.skills.map((skill, sIdx) => (
                                    <li key={sIdx} className="flex items-start gap-3 text-gray-300">
                                        <span className="text-blue-500 mt-1">▹</span>
                                        <span>{skill}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
