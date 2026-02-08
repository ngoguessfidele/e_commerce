"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { WifiOff, RefreshCw } from "lucide-react";

export default function DataFetchError({ section }: { section: string }) {
  const router = useRouter();
  const [retrying, setRetrying] = useState(false);

  const handleRetry = () => {
    setRetrying(true);
    router.refresh();
    // Reset after a short delay in case refresh completes quickly
    setTimeout(() => setRetrying(false), 2000);
  };

  return (
    <div className="text-center py-12 bg-white rounded-lg border border-dashed border-gray-300">
      <WifiOff className="h-10 w-10 text-gray-300 mx-auto mb-3" />
      <p className="text-gray-500 font-medium">Unable to load {section}</p>
      <p className="text-gray-400 text-sm mt-1 mb-4">
        Please check your connection and try again.
      </p>
      <button
        onClick={handleRetry}
        disabled={retrying}
        className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <RefreshCw className={`h-4 w-4 mr-2 ${retrying ? "animate-spin" : ""}`} />
        {retrying ? "Retrying..." : "Try Again"}
      </button>
    </div>
  );
}
