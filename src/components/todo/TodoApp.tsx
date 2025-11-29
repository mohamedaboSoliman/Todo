import { useState } from 'react';
import { Plus, Check, Trash2, GripVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: '1', text: 'Welcome to your Notion-style todo list', completed: false, createdAt: new Date() },
    { id: '2', text: 'Click the checkbox to complete a task', completed: false, createdAt: new Date() },
    { id: '3', text: 'Hover over tasks to see actions', completed: true, createdAt: new Date() },
  ]);
  const [newTodo, setNewTodo] = useState('');

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([
        ...todos,
        {
          id: Date.now().toString(),
          text: newTodo,
          completed: false,
          createdAt: new Date(),
        },
      ]);
      setNewTodo('');
    }
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  return (
    <div className="min-h-screen bg-[#ffffff]">
      {/* Notion-style header */}
      <div className="border-b border-[#e9e9e7]">
        <div className="max-w-4xl mx-auto px-8 py-4">
          <h1 className="text-[#37352f] text-2xl font-semibold">Todo List</h1>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        {/* Add new todo */}
        <div className="mb-6 flex items-center gap-2">
          <Button
            onClick={addTodo}
            size="sm"
            className="bg-[#2383e2] hover:bg-[#1a6ec7] text-white h-8 px-3 rounded-md"
          >
            <Plus className="h-4 w-4" />
          </Button>
          <Input
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add a new task..."
            className="border-none bg-transparent text-[#37352f] placeholder:text-[#9b9a97] focus-visible:ring-0 focus-visible:ring-offset-0 text-base"
          />
        </div>

        {/* Todo list */}
        <div className="space-y-1">
          {todos.map((todo) => (
            <div
              key={todo.id}
              className="group flex items-center gap-2 px-2 py-1.5 rounded hover:bg-[#f7f6f3] transition-colors"
            >
              <div className="opacity-0 group-hover:opacity-100 transition-opacity cursor-grab">
                <GripVertical className="h-4 w-4 text-[#9b9a97]" />
              </div>
              
              <Checkbox
                checked={todo.completed}
                onCheckedChange={() => toggleTodo(todo.id)}
                className="border-[#e9e9e7] data-[state=checked]:bg-[#2383e2] data-[state=checked]:border-[#2383e2]"
              />
              
              <span
                className={`flex-1 text-[15px] ${
                  todo.completed
                    ? 'text-[#9b9a97] line-through'
                    : 'text-[#37352f]'
                }`}
              >
                {todo.text}
              </span>
              
              <Button
                onClick={() => deleteTodo(todo.id)}
                variant="ghost"
                size="sm"
                className="opacity-0 group-hover:opacity-100 transition-opacity h-7 w-7 p-0 hover:bg-[#e9e9e7]"
              >
                <Trash2 className="h-4 w-4 text-[#9b9a97]" />
              </Button>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {todos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#9b9a97] text-sm">No tasks yet. Add one above to get started!</p>
          </div>
        )}

        {/* Stats */}
        <div className="mt-8 pt-4 border-t border-[#e9e9e7]">
          <div className="flex items-center gap-6 text-sm text-[#9b9a97]">
            <span>{todos.length} total tasks</span>
            <span>{todos.filter(t => t.completed).length} completed</span>
            <span>{todos.filter(t => !t.completed).length} remaining</span>
          </div>
        </div>
      </div>
    </div>
  );
}
