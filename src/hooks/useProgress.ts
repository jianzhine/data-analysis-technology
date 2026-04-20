import { useState, useEffect } from 'react';

interface Progress {
  [moduleKey: string]: {
    [problemId: string]: {
      completed: boolean;
      attempts: number;
      lastAttempt: string;
    };
  };
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>({});

  // 从本地存储加载进度
  useEffect(() => {
    try {
      const savedProgress = localStorage.getItem('learningProgress');
      if (savedProgress) {
        setProgress(JSON.parse(savedProgress));
      }
    } catch (error) {
      console.error('Failed to load progress:', error);
    }
  }, []);

  // 保存进度到本地存储
  const saveProgress = (moduleKey: string, problemId: string, completed: boolean) => {
    setProgress(prev => {
      const updated = {
        ...prev,
        [moduleKey]: {
          ...prev[moduleKey],
          [problemId]: {
            completed,
            attempts: (prev[moduleKey]?.[problemId]?.attempts || 0) + 1,
            lastAttempt: new Date().toISOString()
          }
        }
      };
      
      try {
        localStorage.setItem('learningProgress', JSON.stringify(updated));
      } catch (error) {
        console.error('Failed to save progress:', error);
      }
      
      return updated;
    });
  };

  // 获取特定模块的进度
  const getModuleProgress = (moduleKey: string) => {
    const moduleData = progress[moduleKey];
    if (!moduleData) return { completed: 0, total: 0, percentage: 0 };
    
    const total = Object.keys(moduleData).length;
    const completed = Object.values(moduleData).filter(item => item.completed).length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    return { completed, total, percentage };
  };

  // 重置进度
  const resetProgress = () => {
    setProgress({});
    try {
      localStorage.removeItem('learningProgress');
    } catch (error) {
      console.error('Failed to reset progress:', error);
    }
  };

  return {
    progress,
    saveProgress,
    getModuleProgress,
    resetProgress
  };
}
