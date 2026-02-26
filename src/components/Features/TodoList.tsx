import { useState, useEffect } from 'react';
import { Plus, Trash2, Check } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

interface Todo {
  id: string;
  title: string;
  completed: boolean;
  created_at: string;
}

export const TodoList = () => {
  const { user } = useAuth();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      fetchTodos();
    }
  }, [user]);

  const fetchTodos = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setTodos(data);
    }
  };

  const addTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newTodo.trim()) return;

    setLoading(true);
    const { error } = await supabase.from('todos').insert({
      user_id: user.id,
      title: newTodo.trim(),
      completed: false,
    });

    if (!error) {
      setNewTodo('');
      await fetchTodos();
    }
    setLoading(false);
  };

  const toggleTodo = async (id: string, completed: boolean) => {
    const { error } = await supabase
      .from('todos')
      .update({ completed: !completed })
      .eq('id', id);

    if (!error) {
      await fetchTodos();
    }
  };

  const deleteTodo = async (id: string) => {
    const { error } = await supabase
      .from('todos')
      .delete()
      .eq('id', id);

    if (!error) {
      await fetchTodos();
    }
  };

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-xl">Please login to use the Todo List</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-4xl font-bold mb-6">Todo List</h2>

      <form onSubmit={addTodo} className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a new todo..."
            className="flex-1 px-4 py-3 border-2 border-black focus:outline-none focus:border-gray-600"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-black text-white px-6 py-3 font-bold hover:bg-gray-800 disabled:opacity-50 flex items-center gap-2"
          >
            <Plus size={20} />
            Add
          </button>
        </div>
      </form>

      <div className="space-y-2">
        {todos.length === 0 ? (
          <div className="text-center py-12 text-gray-600 border-2 border-black">
            No todos yet. Add one above!
          </div>
        ) : (
          todos.map(todo => (
            <div
              key={todo.id}
              className="flex items-center gap-3 p-4 bg-white border-2 border-black hover:bg-gray-50 transition-colors"
            >
              <button
                onClick={() => toggleTodo(todo.id, todo.completed)}
                className={`flex-shrink-0 w-6 h-6 border-2 border-black flex items-center justify-center ${
                  todo.completed ? 'bg-black' : 'bg-white'
                }`}
              >
                {todo.completed && <Check size={16} className="text-white" />}
              </button>
              <span
                className={`flex-1 ${
                  todo.completed ? 'line-through text-gray-500' : 'text-black'
                }`}
              >
                {todo.title}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="p-2 text-red-600 hover:bg-red-50 transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
