export function LoadingPage() {
  return (
    <div className="h-screen w-full bg-white flex flex-col items-center justify-center">
      <div className="text-sky-500 mb-6">
        <svg className="w-24 h-24" viewBox="0 0 100 100" fill="none">
          <text x="50" y="65" fontSize="36" fontWeight="bold" textAnchor="middle" fill="currentColor">
            SKILLO
          </text>
        </svg>
      </div>
      <div className="w-12 h-12 relative">
        <div className="absolute inset-0 border-4 border-gray-100 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-sky-500 rounded-full border-t-transparent animate-spin"></div>
      </div>
    </div>
  );
}
