import { useState, useEffect, useRef } from 'react';
import { loadPyodide, PyodideInterface } from 'pyodide';

export function usePyodide() {
  const [pyodide, setPyodide] = useState<PyodideInterface | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const isInitializedRef = useRef(false);

  useEffect(() => {
    if (isInitializedRef.current) return;
    isInitializedRef.current = true;

    let isMounted = true;

    async function initPyodide() {
      try {
        console.log('正在初始化 Pyodide...');
        const instance = await loadPyodide({
          indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/',
        });
        
        console.log('Pyodide 加载成功，正在安装必要的包...');
        
        // 加载 micropip
        await instance.loadPackage('micropip');
        
        // 尝试安装常用的数据分析包
        try {
          const micropip = instance.pyimport('micropip');
          await micropip.install(['numpy', 'pandas']);
          console.log('NumPy 和 Pandas 安装成功');
        } catch (err) {
          console.warn('安装包时出现警告，部分功能可能受限:', err);
        }
        
        if (isMounted) {
          setPyodide(instance);
          setLoading(false);
        }
      } catch (err) {
        console.error('初始化 Pyodide 失败:', err);
        if (isMounted) {
          setError(err instanceof Error ? err.message : '初始化失败');
          setLoading(false);
        }
      }
    }

    initPyodide();

    return () => {
      isMounted = false;
    };
  }, []);

  const runCode = async (code: string) => {
    if (!pyodide) {
      throw new Error('Pyodide 还未初始化完成');
    }

    try {
      console.log('执行代码:', code);
      
      // 清空输出
      pyodide.runPython(`
        import sys
        import io
        sys.stdout = io.StringIO()
      `);

      // 执行用户代码
      const result = await pyodide.runPythonAsync(code);
      
      // 获取输出
      const stdout = pyodide.runPython('sys.stdout.getvalue()');
      
      return {
        success: true,
        result,
        stdout
      };
    } catch (err) {
      console.error('代码执行错误:', err);
      return {
        success: false,
        error: err instanceof Error ? err.message : String(err)
      };
    }
  };

  return {
    pyodide,
    loading,
    error,
    runCode
  };
}
