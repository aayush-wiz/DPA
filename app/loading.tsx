// app/loading.tsx
export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white dark:bg-gray-900">
      {/* Background blur (optional) */}
      <div className="absolute inset-0 bg-linear-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900 opacity-70" />

      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Spinner */}
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-gray-300 border-t-slate-600 dark:border-gray-600 dark:border-t-slate-500" />

        {/* Text */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
            Loading...
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Please wait while we prepare everything
          </p>
        </div>

        {/* Optional: pulsing dots */}
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-3 w-3 animate-bounce rounded-full bg-gray-100 dark:bg-gray-200"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
