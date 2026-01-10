export default function Projects() {
    const projects = [
        {
            id: 1,
            title: "Hand Cricket",
            category: "Web App / Multiplayer",
            img: "/projects/hand_cricket.png",
            desc: "Real-time multiplayer game using Django & Firebase.",
            link: "https://github.com/SANKEERTH-CV/django"
        },
        {
            id: 2,
            title: "ARYA Chatbot",
            category: "AI Agent / RAG",
            img: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&q=80&w=800",
            desc: "Intelligent agent built with Python, Ollama, and OpenChat.",
            link: "https://github.com/SANKEERTH-CV/AI_AGENT"
        },
        {
            id: 3,
            title: "Fake Job Logic",
            category: "Data Science / ML",
            img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800",
            desc: "Fraud detection system using Logistic Regression & NLP.",
            link: "https://github.com/SANKEERTH-CV/IDS_PROJECT-SNGCET-FAKE_JOB_DETECTION"
        },
        {
            id: 4,
            title: "Exam Notes Gen",
            category: "AI / Automation",
            img: "/projects/exam_notes.png",
            desc: "PDF analysis & summary generation using Groq API (Llama 3).",
            link: "https://github.com/SANKEERTH-CV/personal-tutor-bot"
        },
    ];

    return (
        <section id="projects" className="relative w-full min-h-screen z-20 bg-black py-24 px-4 md:px-12">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-6xl font-bold mb-16 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
                    Selected Works
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project) => (
                        <a
                            key={project.id}
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer border border-white/10 block"
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                style={{ backgroundImage: `url(${project.img})` }}
                            />
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />

                            {/* Glass Card Content */}
                            <div className="absolute bottom-0 left-0 right-0 p-8 bg-black/60 backdrop-blur-md border-t border-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                                <p className="text-blue-400 text-sm font-semibold uppercase tracking-wider mb-2">{project.category}</p>
                                <p className="text-gray-300 text-sm">{project.desc}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
