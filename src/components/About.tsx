export default function About() {
    return (
        <div id="about" className="min-h-screen bg-black text-white pt-24 px-6 md:px-20">
            <div className="max-w-4xl mx-auto space-y-12">
                {/* Header */}
                <section className="space-y-4">
                    <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
                        About Me
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-400 font-light">
                        Hi, I’m Sankeerth C V 👋
                    </p>
                    <p className="text-lg text-blue-400 font-medium">
                        Aspiring AI Engineer / Data Scientist & Full-Stack Developer
                    </p>
                </section>

                {/* Intro */}
                <section className="space-y-6 text-lg md:text-xl text-gray-300 leading-relaxed border-l-2 border-white/20 pl-6">
                    <p>
                        An enthusiastic <span className="text-white font-medium">BTech Artificial Intelligence & Data Science</span> student
                        with a strong foundation in machine learning, AI agents, and web technologies.
                        I am passionate about solving real-world problems by merging data science with modern web frameworks like Django on React.
                    </p>
                    <p>
                        My goal is to build intelligent systems that drive impact, from AI-powered chatbots to real-time multiplayer web applications.
                    </p>
                </section>

                {/* Experience / Detailed */}
                <section className="space-y-6 text-gray-300">
                    <h2 className="text-3xl font-bold text-white">Experience</h2>

                    <div className="space-y-4">
                        {/* New Internship */}
                        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-white/20 transition-colors">
                            <h3 className="text-xl font-bold text-white">AI Intern</h3>
                            <p className="text-gray-400 text-sm mb-2">NOVOLO AI & AccelerateX</p>
                            <p className="text-gray-300">
                                Gained hands-on experience in AI, Machine Learning, and Deep Learning applications, working with US-based AI companies.
                            </p>
                        </div>

                        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-white/20 transition-colors">
                            <h3 className="text-xl font-bold text-white">Data Science Intern</h3>
                            <p className="text-gray-400 text-sm mb-2">Rounded Professional Program</p>
                            <p className="text-gray-300">
                                Worked on applying SQL and machine learning techniques to real-world datasets, gaining hands-on experience in data preprocessing and model evaluation.
                            </p>
                        </div>
                    </div>
                </section>

                <div className="w-full h-px bg-white/10 my-10" />

                {/* Education */}
                <section className="space-y-6">
                    <h2 className="text-3xl font-bold text-white">Education</h2>

                    <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-colors">
                        <h3 className="text-2xl font-semibold mb-2">BTech – Artificial Intelligence & Data Science</h3>
                        <p className="text-gray-400 text-lg mb-4">APJ Abdul Kalam Technological University (KTU)</p>

                        <div className="flex flex-wrap gap-3">
                            <span className="px-3 py-1 bg-white/10 rounded-full text-sm">AI</span>
                            <span className="px-3 py-1 bg-white/10 rounded-full text-sm">Machine Learning</span>
                            <span className="px-3 py-1 bg-white/10 rounded-full text-sm">Data Science</span>
                            <span className="px-3 py-1 bg-white/10 rounded-full text-sm">Web Development</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 text-gray-300 mt-4">
                        <span className="text-2xl">🏆</span>
                        <span className="font-medium">Participant – MSME Idea Hackathon</span>
                    </div>
                </section>
            </div>
        </div>
    );
}
