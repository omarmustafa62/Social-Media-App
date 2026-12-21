import { HiRefresh } from "react-icons/hi";

export default function ErrorFound({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="relative flex min-h-[calc(100vh-8rem)] items-center justify-center overflow-hidden px-4">
      {/* Animated Background Orbits */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-600/10 blur-3xl dark:from-cyan-400/10 dark:to-blue-500/10 animate-pulse"></div>
        <div className="absolute left-[10%] top-[20%] h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl dark:bg-cyan-300/10 animate-[float_8s_ease-in-out_infinite]"></div>
        <div className="absolute right-[12%] bottom-[18%] h-48 w-48 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-400/10 animate-[float_10s_ease-in-out_infinite_reverse]"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <h1 className="text-[7rem] font-black leading-none tracking-tighter sm:text-[10rem]">
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-[length:200%_auto] bg-clip-text text-transparent animate-[shimmer_6s_linear_infinite]">
            Oops
          </span>
        </h1>

        <div className="mt-2 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl md:text-4xl">
            Something went wrong
          </h2>
          <p className="mx-auto max-w-lg text-base text-slate-600 dark:text-slate-400 sm:text-lg">
            We couldn't load the posts. Check your connection and try again.
          </p>
        </div>

        <div className="mt-8 flex justify-center">
          <button
            onClick={onRetry}
            className="group flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-cyan-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-cyan-500/30 hover:scale-[1.01] active:scale-[0.99]"
          >
            <HiRefresh className="h-4 w-4" />
            Try again
          </button>
        </div>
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
  );
}



