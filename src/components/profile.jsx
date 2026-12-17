import { Link } from 'react-router-dom';

function Profile() {
  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-3 focus:outline-none"
      aria-label="Sai Charan Kotari Home"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/35 bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 font-mono text-sm font-bold tracking-wider text-cyan-300 shadow-lg shadow-cyan-950/40 transition group-hover:border-cyan-300 group-hover:scale-105">
        SC
      </span>
      <div className="leading-tight">
        <span className="block text-base sm:text-lg font-bold tracking-tight text-white group-hover:text-cyan-200 transition">
          Sai Charan Kotari
        </span>
        <span className="hidden sm:block font-mono text-[10px] tracking-wider text-slate-400">
          FULL-STACK · APPSEC · AI
        </span>
      </div>
    </Link>
  );
}

export default Profile;
