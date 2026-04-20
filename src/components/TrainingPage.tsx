import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, CheckCircle, SkipForward, BookOpen, CheckCircle2 } from 'lucide-react';
import { Problem, problemSets } from '@/lib/problems';
import { usePyodide } from '@/hooks/usePyodide';
import { useProgress } from '@/hooks/useProgress';
import ProblemCard from './ProblemCard';
import ProblemNavigator from './ProblemNavigator';
import CodeEditor from './CodeEditor';
import ResultPanel from './ResultPanel';
import ThemeToggle from './ThemeToggle';

interface TrainingPageProps {
  moduleName: string;
  moduleKey: keyof typeof problemSets;
  bgColor: string;
}

export default function TrainingPage({ moduleName, moduleKey, bgColor }: TrainingPageProps) {
  const navigate = useNavigate();
  const problems = problemSets[moduleKey];
  const [currentProblemIndex, setCurrentProblemIndex] = useState(0);
  const [code, setCode] = useState(problems[0].starterCode);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [output, setOutput] = useState<string>();
  const [error, setError] = useState<string>();
  const [success, setSuccess] = useState<boolean>();
  const [showAnswer, setShowAnswer] = useState(false);
  
  const { loading: pyodideLoading, error: pyodideError, runCode } = usePyodide();
  const { saveProgress, progress } = useProgress();

  const currentProblem = problems[currentProblemIndex];

  const handleProblemChange = (index: number) => {
    setCurrentProblemIndex(index);
    setCode(problems[index].starterCode);
    setOutput(undefined);
    setError(undefined);
    setSuccess(undefined);
    setShowAnswer(false);
  };

  const toggleAnswer = () => {
    setShowAnswer(!showAnswer);
  };

  const handleSubmit = async () => {
    if (pyodideLoading) {
      setError('Python 环境还在加载中，请稍候...');
      return;
    }

    if (pyodideError) {
      setError(`Python 环境加载失败: ${pyodideError}`);
      return;
    }

    setIsSubmitting(true);
    setOutput(undefined);
    setError(undefined);
    setSuccess(undefined);

    try {
      const result = await runCode(code);
      
      if (result.success) {
        setOutput(result.stdout || (result.result !== undefined ? String(result.result) : '代码执行成功'));
        
        // 简单的结果检查
        const testCase = currentProblem.testCases[0];
        let isSuccess = false;
        if (testCase.expectedOutput) {
          // 检查输出是否包含预期结果
          const normalizedOutput = (result.stdout || '').trim().toLowerCase();
          const normalizedExpected = testCase.expectedOutput.trim().toLowerCase();
          isSuccess = normalizedOutput.includes(normalizedExpected) || normalizedOutput === normalizedExpected;
        } else {
          isSuccess = true;
        }
        
        setSuccess(isSuccess);
        
        // 保存进度
        if (isSuccess) {
          saveProgress(moduleKey, currentProblem.id, true);
        } else {
          saveProgress(moduleKey, currentProblem.id, false);
        }
      } else {
        setError(result.error);
        setSuccess(false);
        // 保存失败尝试
        saveProgress(moduleKey, currentProblem.id, false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '执行出错');
      setSuccess(false);
      // 保存失败尝试
      saveProgress(moduleKey, currentProblem.id, false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setCode(currentProblem.starterCode);
    setOutput(undefined);
    setError(undefined);
    setSuccess(undefined);
  };

  const handleNext = () => {
    if (currentProblemIndex < problems.length - 1) {
      handleProblemChange(currentProblemIndex + 1);
    }
  };

  return (
    <div className={`min-h-screen ${bgColor}`}>
      <div className="container mx-auto px-4 py-8">
        {/* 导航栏 */}
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/"
            className="flex items-center space-x-2 text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">返回首页</span>
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
            {moduleName}
          </h1>
          <ThemeToggle />
        </div>

        {/* Pyodide 加载提示 */}
        {pyodideLoading && (
          <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-xl p-4 mb-6">
            <div className="flex items-center space-x-3 text-blue-800 dark:text-blue-300">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
              <span>正在加载 Python 环境，请稍候...这可能需要几分钟时间。</span>
            </div>
          </div>
        )}

        {pyodideError && (
          <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6">
            <p className="text-red-800 dark:text-red-300">Python 环境加载失败: {pyodideError}</p>
          </div>
        )}

        {/* 题目导航 */}
        <ProblemNavigator
          problems={problems}
          currentIndex={currentProblemIndex}
          onSelect={handleProblemChange}
          completedProblems={new Set(
            Object.entries(progress[moduleKey] || {})
              .filter(([_, data]) => data.completed)
              .map(([problemId, _]) => problemId)
          )}
        />

        {/* 题目卡片 */}
        <ProblemCard problem={currentProblem} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 代码编辑器 */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">代码编辑器</h3>
            </div>
            <CodeEditor
              code={code}
              onChange={setCode}
            />
            <div className="flex items-center gap-4 mt-4">
              <button
                onClick={handleSubmit}
                disabled={isSubmitting || pyodideLoading}
                className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                <CheckCircle className="w-5 h-5" />
                <span>提交运行</span>
              </button>
              <button
                onClick={handleReset}
                className="flex items-center space-x-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
              >
                <RefreshCw className="w-5 h-5" />
                <span>重置代码</span>
              </button>
              <button
                onClick={toggleAnswer}
                className="flex items-center space-x-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
              >
                <BookOpen className="w-5 h-5" />
                <span>{showAnswer ? '隐藏参考答案' : '查看参考答案'}</span>
              </button>
              {currentProblemIndex < problems.length - 1 && (
                <button
                  onClick={handleNext}
                  className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  <span>下一题</span>
                  <SkipForward className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* 结果面板 */}
          <div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">运行结果</h3>
            <ResultPanel
              isSubmitting={isSubmitting}
              output={output}
              error={error}
              success={success}
            />
            
            {/* 参考答案 */}
            {showAnswer && (
              <div className="mt-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">参考答案</h3>
                <CodeEditor
                  code={currentProblem.answerCode}
                  onChange={() => {}}
                  readOnly={true}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
