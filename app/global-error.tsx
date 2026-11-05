"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global application error:", error);
  }, [error]);

  return (
    <html lang="hr">
      <body className="min-h-screen flex items-center justify-center p-4 font-sans bg-gray-50 text-gray-900">
        <div className="max-w-md w-full bg-white p-6 rounded-lg shadow-lg border border-gray-200 text-center">
          <h2 className="text-xl font-bold mb-2">Došlo je do kritične greške</h2>
          <p className="text-sm text-gray-600 mb-6">
            Aplikacija se nije mogla učitati. Molimo pokušajte ponovno.
          </p>
          <button
            onClick={() => reset()}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium text-sm transition-colors"
          >
            Pokušaj ponovno
          </button>
        </div>
      </body>
    </html>
  );
}

