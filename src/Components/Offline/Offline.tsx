import { FaWifi } from 'react-icons/fa'

export default function Offline() {
  return (
    <>
    <div
          aria-live="assertive"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/45 px-4 backdrop-blur-sm"
          role="alert"
        >
          <section className="w-full max-w-sm rounded-3xl border border-white/70 bg-white/95 p-7 text-center shadow-2xl shadow-slate-950/20 dark:border-slate-700 dark:bg-slate-900/95 dark:shadow-black/40">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-cyan-50 to-blue-100 text-cyan-600 dark:from-cyan-950/70 dark:to-blue-950/70 dark:text-cyan-300">
              <span className="relative">
                <FaWifi aria-hidden="true" className="h-7 w-7" />
                <span className="absolute left-1/2 top-1/2 h-0.5 w-9 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-full bg-rose-500" />
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              You&apos;re offline
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
              Check your internet connection. The app will reconnect
              automatically when you&apos;re back online.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-cyan-50 px-3 py-1.5 text-xs font-medium text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500" />
              </span>
              Waiting for connection
            </div>
          </section>
        </div>
    </>
  )
}
