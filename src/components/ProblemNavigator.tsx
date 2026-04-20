import { Problem } from '@/lib/problems';
import { CheckCircle2 } from 'lucide-react';

interface ProblemNavigatorProps {
  problems: Problem[];
  currentIndex: number;
  onSelect: (index: number) => void;
  completedProblems?: Set<string>;
}

export default function ProblemNavigator({ problems, currentIndex, onSelect, completedProblems }: ProblemNavigatorProps) {
  const difficultyColors = {
    easy: 'bg-green-100 text-green-800 border-green-300',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    hard: 'bg-red-100 text-red-800 border-red-300'
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 mb-6">
      <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-3">题目列表</h3>
      <div className="flex flex-wrap gap-2">
        {problems.map((problem, index) => {
          const isCompleted = completedProblems?.has(problem.id) || false;
          return (
            <button
              key={problem.id}
              onClick={() => onSelect(index)}
              className={`px-4 py-2 rounded-lg font-medium transition-all border-2 flex items-center space-x-2 ${
                currentIndex === index
                  ? 'bg-blue-500 text-white border-blue-500'
                  : isCompleted
                  ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border-green-500'
                  : `${difficultyColors[problem.difficulty]} hover:opacity-80 border-transparent`
              }`}
            >
              {isCompleted && <CheckCircle2 className="w-4 h-4" />}
              <span>题目 {index + 1}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
