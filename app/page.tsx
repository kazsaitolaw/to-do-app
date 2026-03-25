"use client";

import { useState, useRef, useEffect } from "react";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    const text = input.trim();
    if (!text) return;
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
    setInput("");
    inputRef.current?.focus();
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <main className="min-h-screen flex flex-col items-center py-16 px-4">
      {/* ヘッダー */}
      <div className="w-full max-w-md mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-stone-800">
          やること
        </h1>
        <p className="mt-1 text-sm text-stone-400">
          {todos.length === 0
            ? "タスクを追加してみましょう"
            : `${remaining} 件残っています`}
        </p>
      </div>

      {/* 入力エリア */}
      <div className="w-full max-w-md mb-8">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="新しいタスクを入力..."
            className="flex-1 px-4 py-3 rounded-xl bg-white border border-stone-200 text-stone-800 placeholder-stone-300 text-sm outline-none focus:border-stone-400 transition-colors shadow-sm"
          />
          <button
            onClick={addTodo}
            disabled={!input.trim()}
            className="px-5 py-3 rounded-xl bg-stone-800 text-white text-sm font-medium hover:bg-stone-700 active:scale-95 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
          >
            追加
          </button>
        </div>
      </div>

      {/* タスクリスト */}
      <div className="w-full max-w-md space-y-2">
        {todos.length === 0 && (
          <div className="text-center py-16 text-stone-300 select-none">
            <div className="text-5xl mb-3">○</div>
            <p className="text-sm">タスクがありません</p>
          </div>
        )}

        {todos.map((todo) => (
          <div
            key={todo.id}
            className={`group flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white border transition-all shadow-sm ${
              todo.completed
                ? "border-stone-100 opacity-50"
                : "border-stone-200 hover:border-stone-300"
            }`}
          >
            {/* チェックボックス */}
            <button
              onClick={() => toggleTodo(todo.id)}
              className={`flex-shrink-0 w-5 h-5 rounded-full border-2 transition-all flex items-center justify-center ${
                todo.completed
                  ? "bg-stone-800 border-stone-800"
                  : "border-stone-300 hover:border-stone-500"
              }`}
            >
              {todo.completed && (
                <svg
                  className="w-2.5 h-2.5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>

            {/* テキスト */}
            <span
              className={`flex-1 text-sm leading-relaxed ${
                todo.completed ? "line-through text-stone-400" : "text-stone-700"
              }`}
            >
              {todo.text}
            </span>

            {/* 削除ボタン */}
            <button
              onClick={() => deleteTodo(todo.id)}
              className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-stone-100 text-stone-400 hover:text-stone-600"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      {/* 完了済み一括削除 */}
      {todos.some((t) => t.completed) && (
        <div className="w-full max-w-md mt-6 flex justify-end">
          <button
            onClick={() => setTodos(todos.filter((t) => !t.completed))}
            className="text-xs text-stone-400 hover:text-stone-600 transition-colors"
          >
            完了済みを削除
          </button>
        </div>
      )}
    </main>
  );
}
