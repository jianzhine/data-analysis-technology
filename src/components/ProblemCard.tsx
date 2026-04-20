import { Problem } from '@/lib/problems';

interface ProblemCardProps {
  problem: Problem;
}

export default function ProblemCard({ problem }: ProblemCardProps) {
  const difficultyColors = {
    easy: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    hard: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
  };

  const difficultyText = {
    easy: '简单',
    medium: '中等',
    hard: '困难'
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{problem.title}</h2>
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${difficultyColors[problem.difficulty]}`}>
            {difficultyText[problem.difficulty]}
          </span>
        </div>
      </div>
      <div className="text-gray-700 dark:text-gray-300">
        <p className="text-lg">{problem.description}</p>
      </div>
    </div>
  );
}
