'use client';

import { useState, useEffect, useMemo } from 'react';
import Handlebars from 'handlebars';

// Debounce hook
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

const defaultTemplate = `<h1>Hello {{name}}!</h1>
<p>Welcome to our {{company}} website.</p>

{{#if isVip}}
<div class="vip-section">
  <h2>VIP Benefits</h2>
  <ul>
    {{#each benefits}}
    <li>{{this}}</li>
    {{/each}}
  </ul>
</div>
{{/if}}

<h3>Your Orders:</h3>
{{#if orders.length}}
<table>
  <thead>
    <tr>
      <th>Order ID</th>
      <th>Product</th>
      <th>Price</th>
    </tr>
  </thead>
  <tbody>
    {{#each orders}}
    <tr>
      <td>{{id}}</td>
      <td>{{product}}</td>
      <td>\${{price}}</td>
    </tr>
    {{/each}}
  </tbody>
</table>
{{else}}
<p>No orders found.</p>
{{/if}}`;

const defaultData = `{
  "name": "John Doe",
  "company": "Acme Corp",
  "isVip": true,
  "benefits": [
    "Free shipping",
    "24/7 support",
    "Exclusive discounts"
  ],
  "orders": [
    {
      "id": "12345",
      "product": "Widget A",
      "price": "29.99"
    },
    {
      "id": "12346",
      "product": "Widget B",
      "price": "39.99"
    }
  ]
}`;

const defaultCss = `/* Add your custom CSS here */
table {
  width: 100%;
  border-collapse: collapse;
  margin: 1rem 0;
}

th, td {
  border: 1px solid #e5e7eb;
  padding: 0.5rem;
  text-align: left;
}

th {
  background-color: #f9fafb;
  font-weight: 600;
}

.vip-section {
  background-color: #fef3c7;
  border: 2px solid #f59e0b;
  border-radius: 0.5rem;
  padding: 1rem;
  margin: 1rem 0;
}

.vip-section h2 {
  margin-top: 0;
  color: #92400e;
}

h1 {
  color: #1f2937;
  font-size: 2rem;
  margin-bottom: 1rem;
}

p {
  color: #4b5563;
  line-height: 1.5;
  margin-bottom: 1rem;
}`;

export default function HandlebarsEditor() {
  const [template, setTemplate] = useState(defaultTemplate);
  const [data, setData] = useState(defaultData);
  const [css, setCss] = useState(defaultCss);

  // Debounced values
  const debouncedTemplate = useDebounce(template, 1000);
  const debouncedData = useDebounce(data, 1000);
  const debouncedCss = useDebounce(css, 1000);

  // Compile template when debounced values change
  const { compiledHtml, styledHtml, error } = useMemo(() => {
    try {
      const parsedData = JSON.parse(debouncedData);
      const compiledTemplate = Handlebars.compile(debouncedTemplate);
      const result = compiledTemplate(parsedData);
      
      // Create styled HTML with injected CSS
      const styledResult = `<style>${debouncedCss}</style>${result}`;
      
      return { compiledHtml: result, styledHtml: styledResult, error: '' };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      return { compiledHtml: '', styledHtml: '', error: `Error: ${errorMessage}` };
    }
  }, [debouncedTemplate, debouncedData, debouncedCss]);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Left Panel - Template Editor */}
      <div className="w-1/3 flex flex-col border-r border-gray-300">
        <div className="bg-gray-800 text-white p-4">
          <h2 className="text-lg font-semibold">Template</h2>
        </div>
        
        <textarea
          value={template}
          onChange={(e) => setTemplate(e.target.value)}
          className="flex-1 p-4 font-mono text-sm text-gray-900 bg-white resize-none border-none outline-none"
          placeholder="Enter your Handlebars template here..."
        />
      </div>

      {/* Middle Panel - Data & CSS */}
      <div className="w-1/3 flex flex-col border-r border-gray-300">
        {/* Data Editor */}
        <div className="flex-1 flex flex-col">
          <div className="bg-gray-700 text-white px-4 py-2 text-sm font-medium">
            Data (JSON)
          </div>
          <textarea
            value={data}
            onChange={(e) => setData(e.target.value)}
            className="flex-1 p-4 font-mono text-sm text-gray-900 bg-white resize-none border-none outline-none"
            placeholder="Enter your JSON data here..."
          />
        </div>

        {/* CSS Editor */}
        <div className="flex-1 flex flex-col border-t border-gray-300">
          <div className="bg-gray-700 text-white px-4 py-2 text-sm font-medium">
            Custom CSS
          </div>
          <textarea
            value={css}
            onChange={(e) => setCss(e.target.value)}
            className="flex-1 p-4 font-mono text-sm text-gray-900 bg-white resize-none border-none outline-none"
            placeholder="Enter your custom CSS here..."
          />
        </div>
      </div>

      {/* Right Panel - Preview */}
      <div className="w-1/3 flex flex-col">
        <div className="bg-gray-800 text-white p-4 flex justify-between items-center">
          <h2 className="text-lg font-semibold">Preview</h2>
          <span className="text-xs text-white bg-gray-600 px-2 py-1 rounded">
            Updates after 1s of inactivity
          </span>
        </div>

        <div className="flex-1 p-4 overflow-auto bg-white">
          {error ? (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              <strong className="font-bold">Error:</strong>
              <pre className="mt-2 text-sm whitespace-pre-wrap">{error}</pre>
            </div>
          ) : (
            <div
              dangerouslySetInnerHTML={{ __html: styledHtml }}
            />
          )}
        </div>

        {/* Raw HTML View */}
        <div className="border-t border-gray-300 bg-gray-50">
          <div className="bg-gray-700 text-white px-4 py-2 text-sm font-medium">
            Generated HTML + CSS
          </div>
          <pre className="p-4 text-xs bg-gray-50 overflow-auto max-h-48 text-gray-700">
            {styledHtml}
          </pre>
        </div>
      </div>
    </div>
  );
}