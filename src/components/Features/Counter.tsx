import { useState, useEffect } from 'react';
import { Plus, Minus, RotateCcw } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

export const Counter = () => {
  const { user } = useAuth();
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      fetchCounter();
    }
  }, [user]);

  const fetchCounter = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('counter_state')
      .select('count')
      .eq('user_id', user.id)
      .maybeSingle();

    if (!error && data) {
      setCount(data.count);
    }
  };

  const updateCounter = async (newCount: number) => {
    if (!user) return;

    setLoading(true);
    const { data: existing } = await supabase
      .from('counter_state')
      .select('id')
      .eq('user_id', user.id)
      .maybeSingle();

    if (existing) {
      await supabase
        .from('counter_state')
        .update({ count: newCount, updated_at: new Date().toISOString() })
        .eq('user_id', user.id);
    } else {
      await supabase
        .from('counter_state')
        .insert({ user_id: user.id, count: newCount });
    }

    setCount(newCount);
    setLoading(false);
  };

  const increment = () => updateCounter(count + 1);
  const decrement = () => updateCounter(count - 1);
  const reset = () => updateCounter(0);

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-xl">Please login to use the Counter</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-4xl font-bold mb-6 text-center">Counter</h2>

      <div className="bg-white border-4 border-black p-8">
        <div className="text-center mb-8">
          <div className="text-8xl font-bold mb-2">{count}</div>
          <div className="text-sm uppercase tracking-wide text-gray-600">
            Current Count
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4">
          <button
            onClick={decrement}
            disabled={loading}
            className="bg-white border-2 border-black p-6 font-bold hover:bg-gray-100 disabled:opacity-50 flex items-center justify-center transition-colors"
          >
            <Minus size={32} />
          </button>
          <button
            onClick={reset}
            disabled={loading}
            className="bg-white border-2 border-black p-6 font-bold hover:bg-gray-100 disabled:opacity-50 flex items-center justify-center transition-colors"
          >
            <RotateCcw size={32} />
          </button>
          <button
            onClick={increment}
            disabled={loading}
            className="bg-white border-2 border-black p-6 font-bold hover:bg-gray-100 disabled:opacity-50 flex items-center justify-center transition-colors"
          >
            <Plus size={32} />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 text-xs text-center font-bold uppercase">
          <div>Decrease</div>
          <div>Reset</div>
          <div>Increase</div>
        </div>
      </div>
    </div>
  );
};
