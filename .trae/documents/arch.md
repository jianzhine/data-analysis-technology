
## 1. Architecture Design

```mermaid
graph TB
    subgraph Frontend["前端 (React + TypeScript + Tailwind)"]
        Router["路由管理 (react-router-dom)"]
        Components["可复用组件"]
        Pages["页面组件"]
        Utils["工具函数"]
        Store["状态管理 (zustand)"]
    end
    
    subgraph CodeExecution["代码执行层"]
        Pyodide["Pyodide (浏览器端Python解释器)"]
    end
    
    Frontend --> CodeExecution
```

## 2. Technology Description

- 前端: React@18 + TypeScript + tailwindcss@3 + vite
- 初始化工具: vite-init
- 代码执行: Pyodide (在浏览器端运行Python代码)
- 状态管理: zustand
- 路由: react-router-dom
- 图标: lucide-react
- 代码编辑器: react-simple-code-editor 或 CodeMirror

## 3. Route Definitions

| Route | Purpose |
|-------|---------|
| / | 首页 - 训练模块选择 |
| /python-basics | Python基础训练页面 |
| /numpy | NumPy训练页面 |
| /pandas | Pandas训练页面 |
| /matplotlib | Matplotlib训练页面 |
| /comprehensive | 数据分析综合训练页面 |

## 4. API Definitions (if backend exists)
不适用，使用浏览器端Pyodide执行代码

## 5. Server Architecture Diagram (if backend exists)
不适用

## 6. Data Model (if applicable)
不适用，使用本地存储存储练习记录
