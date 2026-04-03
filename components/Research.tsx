export default function Research() {
  return (
    <section className="py-24 px-8 bg-surface-container-low relative overflow-hidden" id="academic">
      {/* Decorative background element */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <div className="text-center mb-16 relative">
          <h2 className="text-4xl font-headline font-bold mb-4">
            Academic Projects & Exploration
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">
            Exploring AI, data science, and intelligent systems through academic projects and self-driven learning.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Item 1 */}
          <div
            className="group relative p-8 rounded-2xl bg-surface-container-high border border-outline-variant/10 hover:border-primary/30 hover:shadow-[0_0_30px_rgba(182,160,255,0.05)] hover:-translate-y-2 transition-all duration-300 flex flex-col h-full reveal-staggered"
            style={{ "--delay": "0s" } as React.CSSProperties}
          >
            <h3 className="text-xl font-bold font-headline mb-3 text-white group-hover:text-primary transition-colors">
              Machine Learning Model Exploration
            </h3>
            <p className="text-on-surface-variant text-sm mb-6 flex-grow leading-relaxed">
              Studied and implemented various machine learning algorithms including regression and classification models to understand their real-world applications.
            </p>
            <div className="flex flex-wrap gap-2 mt-auto">
              <span className="px-2 py-1 bg-surface-container-highest rounded text-[10px] font-bold uppercase text-primary border border-primary/10">Python</span>
              <span className="px-2 py-1 bg-surface-container-highest rounded text-[10px] font-bold uppercase text-primary border border-primary/10">Scikit-learn</span>
              <span className="px-2 py-1 bg-surface-container-highest rounded text-[10px] font-bold uppercase text-primary border border-primary/10">Pandas</span>
            </div>
          </div>

          {/* Item 2 */}
          <div
            className="group relative p-8 rounded-2xl bg-surface-container-high border border-outline-variant/10 hover:border-secondary/30 hover:shadow-[0_0_30px_rgba(124,228,255,0.05)] hover:-translate-y-2 transition-all duration-300 flex flex-col h-full reveal-staggered"
            style={{ "--delay": "0.1s" } as React.CSSProperties}
          >
            <h3 className="text-xl font-bold font-headline mb-3 text-white group-hover:text-secondary transition-colors">
              AI Chatbot Development
            </h3>
            <p className="text-on-surface-variant text-sm mb-6 flex-grow leading-relaxed">
              Built a basic AI chatbot using natural language processing techniques to understand user input and generate meaningful responses.
            </p>
            <div className="flex flex-wrap gap-2 mt-auto">
              <span className="px-2 py-1 bg-surface-container-highest rounded text-[10px] font-bold uppercase text-secondary border border-secondary/10">NLP</span>
              <span className="px-2 py-1 bg-surface-container-highest rounded text-[10px] font-bold uppercase text-secondary border border-secondary/10">Python</span>
              <span className="px-2 py-1 bg-surface-container-highest rounded text-[10px] font-bold uppercase text-secondary border border-secondary/10">APIs</span>
            </div>
          </div>

          {/* Item 3 */}
          <div
            className="group relative p-8 rounded-2xl bg-surface-container-high border border-outline-variant/10 hover:border-tertiary/30 hover:shadow-[0_0_30px_rgba(119,161,255,0.05)] hover:-translate-y-2 transition-all duration-300 flex flex-col h-full reveal-staggered"
            style={{ "--delay": "0.2s" } as React.CSSProperties}
          >
            <h3 className="text-xl font-bold font-headline mb-3 text-white group-hover:text-tertiary transition-colors">
              Data Analysis Projects
            </h3>
            <p className="text-on-surface-variant text-sm mb-6 flex-grow leading-relaxed">
              Performed data analysis and visualization on real-world datasets to extract insights and understand data-driven decision making.
            </p>
            <div className="flex flex-wrap gap-2 mt-auto">
              <span className="px-2 py-1 bg-surface-container-highest rounded text-[10px] font-bold uppercase text-tertiary border border-tertiary/10">Pandas</span>
              <span className="px-2 py-1 bg-surface-container-highest rounded text-[10px] font-bold uppercase text-tertiary border border-tertiary/10">NumPy</span>
              <span className="px-2 py-1 bg-surface-container-highest rounded text-[10px] font-bold uppercase text-tertiary border border-tertiary/10">Matplotlib</span>
            </div>
          </div>

          {/* Item 4 */}
          <div
            className="group relative p-8 rounded-2xl bg-surface-container-high border border-outline-variant/10 hover:border-primary/30 hover:shadow-[0_0_30px_rgba(182,160,255,0.05)] hover:-translate-y-2 transition-all duration-300 flex flex-col h-full reveal-staggered"
            style={{ "--delay": "0.3s" } as React.CSSProperties}
          >
            <h3 className="text-xl font-bold font-headline mb-3 text-white group-hover:text-primary transition-colors">
              Exploring AI Systems
            </h3>
            <p className="text-on-surface-variant text-sm mb-6 flex-grow leading-relaxed">
              Studying the fundamentals of AI systems, including model design, training workflows, and real-world deployment considerations.
            </p>
            <div className="flex flex-wrap gap-2 mt-auto">
              <span className="px-2 py-1 bg-surface-container-highest rounded text-[10px] font-bold uppercase text-primary border border-primary/10">AI Systems</span>
              <span className="px-2 py-1 bg-surface-container-highest rounded text-[10px] font-bold uppercase text-primary border border-primary/10">ML Concepts</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}