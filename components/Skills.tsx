export default function Skills() {
  return (
    <section className="py-24 px-8" id="skills">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-headline font-bold mb-16 text-center">
          Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          <div className="space-y-6">
            <h3 className="text-sm font-black tracking-widest text-primary uppercase border-b border-primary/20 pb-2">
              Languages
            </h3>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-surface-container-high rounded-full text-sm border border-outline-variant/20 hover:border-primary/50 transition-colors duration-300">Python</span>
              <span className="px-4 py-2 bg-surface-container-high rounded-full text-sm border border-outline-variant/20 hover:border-primary/50 transition-colors duration-300">JavaScript</span>
              <span className="px-4 py-2 bg-surface-container-high rounded-full text-sm border border-outline-variant/20 hover:border-primary/50 transition-colors duration-300">C</span>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-sm font-black tracking-widest text-secondary uppercase border-b border-secondary/20 pb-2">
              Libraries & Frameworks
            </h3>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-surface-container-high rounded-full text-sm border border-outline-variant/20 hover:border-secondary/50 transition-colors duration-300">Pandas</span>
              <span className="px-4 py-2 bg-surface-container-high rounded-full text-sm border border-outline-variant/20 hover:border-secondary/50 transition-colors duration-300">NumPy</span>
              <span className="px-4 py-2 bg-surface-container-high rounded-full text-sm border border-outline-variant/20 hover:border-secondary/50 transition-colors duration-300">Scikit-learn</span>
              <span className="px-4 py-2 bg-surface-container-high rounded-full text-sm border border-outline-variant/20 hover:border-secondary/50 transition-colors duration-300">Matplotlib</span>
              <span className="px-4 py-2 bg-surface-container-high rounded-full text-sm border border-outline-variant/20 hover:border-secondary/50 transition-colors duration-300">React</span>
              <span className="px-4 py-2 bg-surface-container-high rounded-full text-sm border border-outline-variant/20 hover:border-secondary/50 transition-colors duration-300">Next.js</span>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-sm font-black tracking-widest text-tertiary uppercase border-b border-tertiary/20 pb-2">
              Tools
            </h3>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-surface-container-high rounded-full text-sm border border-outline-variant/20 hover:border-tertiary/50 transition-colors duration-300">Git</span>
              <span className="px-4 py-2 bg-surface-container-high rounded-full text-sm border border-outline-variant/20 hover:border-tertiary/50 transition-colors duration-300">GitHub</span>
              <span className="px-4 py-2 bg-surface-container-high rounded-full text-sm border border-outline-variant/20 hover:border-tertiary/50 transition-colors duration-300">VS Code</span>
              <span className="px-4 py-2 bg-surface-container-high rounded-full text-sm border border-outline-variant/20 hover:border-tertiary/50 transition-colors duration-300">Jupyter Notebook</span>
              <span className="px-4 py-2 bg-surface-container-high rounded-full text-sm border border-outline-variant/20 hover:border-tertiary/50 transition-colors duration-300">Power BI</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}