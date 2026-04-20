import { Link } from "react-router-dom";
import { BookOpen, Code, Database, BarChart3, Brain, TrendingUp, Activity, Zap, PieChart } from "lucide-react";
import { useProgress } from "@/hooks/useProgress";
import ProgressBar from "@/components/ProgressBar";
import ThemeToggle from "@/components/ThemeToggle";

const modules = [
  {
    id: "python-basics",
    title: "Python基础",
    description: "学习Python的基本语法、数据类型、控制结构等（12题）",
    icon: <Code className="w-8 h-8" />,
    color: "bg-warm-yellow",
    href: "/python-basics"
  },
  {
    id: "numpy",
    title: "NumPy基础",
    description: "学习NumPy的数组操作、矩阵运算、广播机制等（10题）",
    icon: <Database className="w-8 h-8" />,
    color: "bg-light-green",
    href: "/numpy"
  },
  {
    id: "pandas",
    title: "Pandas基础",
    description: "学习Pandas的数据处理、数据清洗、分组聚合等（10题）",
    icon: <BarChart3 className="w-8 h-8" />,
    color: "bg-light-orange",
    href: "/pandas"
  },
  {
    id: "matplotlib",
    title: "Matplotlib可视化",
    description: "学习使用Matplotlib进行数据可视化和图表绘制（6题）",
    icon: <BookOpen className="w-8 h-8" />,
    color: "bg-light-blue",
    href: "/matplotlib"
  },
  {
    id: "advanced-analytics",
    title: "数据分析高级",
    description: "学习相关分析、时间序列、数据标准化等高级技术（3题）",
    icon: <Activity className="w-8 h-8" />,
    color: "bg-purple-100",
    href: "/advanced-analytics"
  },
  {
    id: "ml-basics",
    title: "机器学习基础",
    description: "学习线性回归、逻辑回归等机器学习基础概念（2题）",
    icon: <Zap className="w-8 h-8" />,
    color: "bg-pink-100",
    href: "/ml-basics"
  },
  {
    id: "advanced-viz",
    title: "数据可视化进阶",
    description: "学习热力图、箱线图等高级可视化技术（2题）",
    icon: <PieChart className="w-8 h-8" />,
    color: "bg-cyan-100",
    href: "/advanced-viz"
  },
  {
    id: "comprehensive",
    title: "综合实战",
    description: "综合运用所学知识完成数据分析项目",
    icon: <Brain className="w-8 h-8" />,
    color: "bg-peach",
    href: "/comprehensive"
  }
];

export default function Home() {
  const { getModuleProgress, resetProgress } = useProgress();

  return (
    <div className="min-h-screen bg-gradient-to-br from-warm-cream to-light-green">
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-end mb-4">
          <ThemeToggle />
        </div>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            🐍 数据分析技术训练平台
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            欢迎来到商务数据分析技术训练平台！
            选择以下模块开始你的学习之旅，我们将自动出题并批改你的代码。
          </p>
        </div>

        {/* 学习进度 */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 mb-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center">
              <TrendingUp className="w-6 h-6 mr-2" />
              学习进度
            </h2>
            <button
              onClick={resetProgress}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm font-medium"
            >
              重置进度
            </button>
          </div>
          <div className="space-y-4">
            {modules.map((module) => {
              const progress = getModuleProgress(module.id);
              return (
                <ProgressBar
                  key={module.id}
                  progress={progress.percentage}
                  label={module.title}
                  completed={progress.completed}
                  total={progress.total}
                />
              );
            })}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {modules.map((module) => (
            <Link key={module.id} to={module.href} className="group">
              <div className={`
                ${module.color} dark:bg-gray-700 
                rounded-2xl p-8 
                shadow-lg hover:shadow-xl 
                transition-all duration-300 
                transform hover:-translate-y-2
                border-2 border-transparent
                hover:border-gray-300
              `}>
                <div className="mb-4 text-gray-700 dark:text-gray-200 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                  {module.icon}
                </div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-3 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                  {module.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors">
                  {module.description}
                </p>
                <div className="mt-6 flex items-center text-gray-700 dark:text-gray-200 font-semibold group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                  <span>开始学习</span>
                  <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 max-w-3xl mx-auto shadow-md">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">📚 使用指南</h3>
            <ul className="text-gray-600 dark:text-gray-300 text-left space-y-3">
              <li className="flex items-start">
                <span className="text-green-600 mr-3 mt-1">✓</span>
                <span>选择你感兴趣的训练模块</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-3 mt-1">✓</span>
                <span>阅读题目要求，在代码编辑器中编写解决方案</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-3 mt-1">✓</span>
                <span>点击"提交答案"，系统将自动批改</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-3 mt-1">✓</span>
                <span>查看结果和错误提示，不断改进你的代码</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
