interface ProgressBarProps {
  progress: number;
  label: string;
  completed: number;
  total: number;
}

export default function ProgressBar({ progress, label, completed, total }: ProgressBarProps) {
  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-2">
        <span className="font-medium text-gray-700">{label}</span>
        <span className="text-sm text-gray-600">{completed}/{total}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div
          className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}
