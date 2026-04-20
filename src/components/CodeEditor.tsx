import Editor from 'react-simple-code-editor';
import { highlight, languages } from 'prismjs';
import 'prismjs/components/prism-python';
import 'prismjs/themes/prism-tomorrow.css';

interface CodeEditorProps {
  code: string;
  onChange: (code: string) => void;
  readOnly?: boolean;
}

export default function CodeEditor({ code, onChange, readOnly = false }: CodeEditorProps) {
  return (
    <div className="rounded-xl overflow-hidden shadow-lg border-2 border-gray-200">
      <div className="bg-gray-800 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <span className="text-gray-400 text-sm">Python</span>
      </div>
      <Editor
        value={code}
        onValueChange={onChange}
        highlight={code => highlight(code, languages.python, 'python')}
        padding={16}
        readOnly={readOnly}
        className="font-mono text-sm"
        style={{
          fontFamily: '"Fira Code", "Fira Mono", monospace',
          fontSize: 14,
          backgroundColor: '#2d2d2d',
          minHeight: '300px'
        }}
        textareaClassName="focus:outline-none"
      />
    </div>
  );
}
