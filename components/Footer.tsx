export default function Footer() {
  return (
    <footer className="bg-neutral-950 w-full border-t border-white/5">
      <div className="flex flex-col md:flex-row justify-between items-center px-12 py-12 w-full max-w-7xl mx-auto">
        <div className="text-xl font-bold tracking-tighter text-white uppercase font-headline mb-6 md:mb-0">
          SINCHANA
        </div>
        <div className="flex gap-8 mb-8 md:mb-0">
          <a className="text-neutral-500 font-inter text-xs tracking-widest uppercase hover:text-cyan-400 transition-colors opacity-80 hover:opacity-100" href="https://github.com/sinchanasubramani512-commits" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="text-neutral-500 font-inter text-xs tracking-widest uppercase hover:text-cyan-400 transition-colors opacity-80 hover:opacity-100" href="https://www.linkedin.com/in/sinchana-subramani-8537a529b?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="text-neutral-500 font-inter text-xs tracking-widest uppercase hover:text-cyan-400 transition-colors opacity-80 hover:opacity-100" href="mailto:sinchanasubramani512@gmail.com">Email</a>
        </div>
        <div className="text-neutral-500 font-inter text-[10px] tracking-widest uppercase text-center md:text-right">
          © {new Date().getFullYear()} SINCHANA SUBRAMANI. ENGINEERED FOR PRECISION.
        </div>
      </div>
    </footer>
  );
}
