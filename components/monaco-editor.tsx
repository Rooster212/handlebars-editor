'use client';

import { Editor } from '@monaco-editor/react';
import { useRef } from 'react';
import type { editor } from 'monaco-editor';

interface MonacoEditorProps {
  height: string;
  language: string;
  value: string;
  onChange: (value: string | undefined) => void;
  theme?: string;
  options?: editor.IStandaloneEditorConstructionOptions;
}

export default function MonacoEditor({
  height,
  language,
  value,
  onChange,
  theme = 'vs',
  options = {}
}: MonacoEditorProps) {
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);

  const handleEditorDidMount = (editor: editor.IStandaloneCodeEditor, monaco: typeof import('monaco-editor')) => {
    editorRef.current = editor;
    
    // Register Handlebars language if not already registered
    if (language === 'handlebars' && !monaco.languages.getLanguages().find((lang) => lang.id === 'handlebars')) {
      monaco.languages.register({ id: 'handlebars' });
      
      // Define Handlebars syntax highlighting
      monaco.languages.setMonarchTokensProvider('handlebars', {
        tokenizer: {
          root: [
            [/\{\{\{[^}]*\}\}\}/, 'string.escape'], // Triple braces (unescaped)
            [/\{\{[^}]*\}\}/, 'string'], // Double braces (escaped)
            [/\{\{#[^}]*\}\}/, 'keyword'], // Block helpers
            [/\{\{\/[^}]*\}\}/, 'keyword'], // End block helpers
            [/\{\{\^[^}]*\}\}/, 'keyword'], // Inverted sections
            [/\{\{![^}]*\}\}/, 'comment'], // Comments
            [/\{\{>[^}]*\}\}/, 'type'], // Partials
            [/<[^>]*>/, 'tag'], // HTML tags
            [/[{}]/, 'delimiter.bracket'],
          ],
        },
      });

      // Define theme colors for Handlebars
      monaco.editor.defineTheme('handlebars-theme', {
        base: 'vs',
        inherit: true,
        rules: [
          { token: 'string', foreground: '0451A5' },
          { token: 'string.escape', foreground: 'EE0000' },
          { token: 'keyword', foreground: 'AF00DB' },
          { token: 'comment', foreground: '008000' },
          { token: 'type', foreground: '267F99' },
          { token: 'tag', foreground: '800000' },
        ],
        colors: {}
      });
    }
  };

  const defaultOptions: editor.IStandaloneEditorConstructionOptions = {
    minimap: { enabled: false },
    scrollBeyondLastLine: false,
    fontSize: 14,
    lineNumbers: 'on' as const,
    wordWrap: 'on' as const,
    automaticLayout: true,
    ...options,
  };

  return (
    <Editor
      height={height}
      language={language === 'handlebars' ? 'html' : language} // Fall back to HTML for Handlebars for better basic support
      value={value}
      onChange={onChange}
      theme={theme}
      options={defaultOptions}
      onMount={handleEditorDidMount}
    />
  );
}