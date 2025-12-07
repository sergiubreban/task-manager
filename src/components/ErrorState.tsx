interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="bg-red-950 border border-red-800 rounded-lg p-6 max-w-md">
        <h2 className="text-red-300 font-bold text-xl mb-2">Error</h2>
        <p className="text-red-400">{message}</p>
        <button
          onClick={onRetry}
          className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-500 transition-colors"
        >
          Retry
        </button>
      </div>
    </div>
  );
}
