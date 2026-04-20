interface ResultPanelProps {
  isSubmitting?: boolean;
  output?: string;
  error?: string;
  success?: boolean;
}

export default function ResultPanel({ isSubmitting, output, error, success }: ResultPanelProps) {
  if (isSubmitting) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">运行中...</h3>
        <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
          <span>正在执行代码，请稍候...</span>
        </div>
      </div>
    );
  }

  if (!output && !error) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">运行结果</h3>
        <p className="text-gray-500 dark:text-gray-400">提交代码后将显示运行结果</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white">运行结果</h3>
        {success !== undefined && (
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            success 
              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' 
              : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
          }`}>
            {success ? '✓ 通过' : '✗ 失败'}
          </span>
        )}
      </div>
      
      {error && (
        <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
          <h4 className="font-semibold text-red-800 dark:text-red-300 mb-2">错误信息</h4>
          <pre className="text-sm text-red-700 dark:text-red-400 whitespace-pre-wrap">{error}</pre>
        </div>
      )}
      
      {output && (
        <div className="p-4 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg">
          <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">输出</h4>
          <pre className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{output}</pre>
        </div>
      )}
    </div>
  );
}
