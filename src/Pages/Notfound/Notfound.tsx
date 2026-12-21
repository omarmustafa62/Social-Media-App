import { useNavigate, useLocation } from "react-router-dom";
import { HiHome, HiArrowLeft } from "react-icons/hi";
import { Helmet } from "react-helmet";

export default function Notfound() {
  const navigate = useNavigate();
  const location = useLocation();
  const attemptedPath = location.pathname;

  return (
    <>
    <Helmet>
      <title>Page not found | Flux</title>
      <meta name="description" content="The page you requested could not be found on Flux." />
    </Helmet>
    <div className="relative flex min-h-[calc(100vh-8rem)] items-center justify-center overflow-hidden px-4">
      {/* Animated Background Orbits */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-600/10 blur-3xl dark:from-cyan-400/10 dark:to-blue-500/10 animate-pulse"></div>
        <div className="absolute left-[10%] top-[20%] h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl dark:bg-cyan-300/10 animate-[float_8s_ease-in-out_infinite]"></div>
        <div className="absolute right-[12%] bottom-[18%] h-48 w-48 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-400/10 animate-[float_10s_ease-in-out_infinite_reverse]"></div>
        <div className="absolute right-[30%] top-[15%] h-24 w-24 rounded-full bg-cyan-300/10 blur-2xl dark:bg-cyan-200/10 animate-[float_6s_ease-in-out_infinite]"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        {/* Glitchy 404 */}
        <div className="relative select-none">
          <h1 className="text-[9rem] font-black leading-none tracking-tighter sm:text-[12rem] md:text-[16rem] lg:text-[18rem]">
            <span className="relative bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-[length:200%_auto] bg-clip-text text-transparent animate-[shimmer_6s_linear_infinite]">
              404
            </span>
          </h1>
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 -translate-x-[52%] -translate-y-[48%] text-[9rem] font-black leading-none tracking-tighter text-cyan-400/40 blur-sm sm:text-[12rem] md:text-[16rem] lg:text-[18rem] dark:text-cyan-300/25"
          >
            404
          </span>
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 -translate-x-[48%] -translate-y-[52%] text-[9rem] font-black leading-none tracking-tighter text-blue-500/40 blur-sm sm:text-[12rem] md:text-[16rem] lg:text-[18rem] dark:text-blue-400/25"
          >
            404
          </span>
        </div>

        {/* Message */}
        <div className="-mt-6 space-y-4 sm:-mt-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl md:text-4xl">
            Lost in the{" "}
            <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Flux
            </span>
          </h2>
          <p className="mx-auto max-w-lg text-base text-slate-600 dark:text-slate-400 sm:text-lg">
            We couldn't find anything at
          </p>
          <div className="flex justify-center">
            <code className="max-w-full break-all rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2 text-sm font-mono text-cyan-600 shadow-sm shadow-slate-100/50 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 dark:text-cyan-400 dark:shadow-slate-900/50 sm:text-base">
              {attemptedPath}
            </code>
          </div>
          <p className="mx-auto max-w-lg text-base text-slate-600 dark:text-slate-400 sm:text-lg">
            This page might've been moved, deleted, or it never existed in the
            first place.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <button
            onClick={() => navigate(-1)}
            className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-6 py-2.5 text-sm font-medium text-slate-700 shadow-sm shadow-slate-100/50 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-cyan-600 hover:shadow-md hover:shadow-cyan-500/10 dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-200 dark:shadow-slate-900/50 dark:hover:border-cyan-400/40 dark:hover:text-cyan-400 sm:w-auto"
          >
            <HiArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
            Go Back
          </button>
          <button
            onClick={() => navigate("/")}
            className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-cyan-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-cyan-500/30 hover:scale-[1.01] active:scale-[0.99] sm:w-auto"
          >
            <HiHome className="h-4 w-4" />
            Back to Home
          </button>
        </div>

        {/* Subtle hint */}
        <p className="mt-10 text-xs uppercase tracking-[0.4em] text-slate-400 dark:text-slate-600">
          Error · Not Found
        </p>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-12px) translateX(6px); }
          50% { transform: translateY(-6px) translateX(-8px); }
          75% { transform: translateY(-14px) translateX(4px); }
        }
        @keyframes shimmer {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </div>
    </>
  );
}
