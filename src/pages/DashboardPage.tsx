import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, ShoppingBag } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

interface Order {
  id: string;
  total_amount: number;
  status: string;
  payment_method: string;
  created_at: string;
}

export const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }
    fetchOrders();
  }, [user, navigate]);

  const fetchOrders = async () => {
    if (!user) return;

    setLoading(true);
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setOrders(data);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">Loading...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white border-2 border-black p-6">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-black text-white">
              <ShoppingBag size={32} />
            </div>
            <div>
              <p className="text-sm text-gray-600 uppercase">Total Orders</p>
              <p className="text-3xl font-bold">{orders.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white border-2 border-black p-6">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-black text-white">
              <Package size={32} />
            </div>
            <div>
              <p className="text-sm text-gray-600 uppercase">Completed</p>
              <p className="text-3xl font-bold">
                {orders.filter(o => o.status === 'completed').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border-2 border-black p-6">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-black text-white">
              <span className="text-3xl font-bold">$</span>
            </div>
            <div>
              <p className="text-sm text-gray-600 uppercase">Total Spent</p>
              <p className="text-3xl font-bold">
                ${orders.reduce((sum, o) => sum + Number(o.total_amount), 0).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-2 border-black">
        <div className="p-6 border-b-2 border-black">
          <h2 className="text-2xl font-bold">Recent Orders</h2>
        </div>

        {orders.length === 0 ? (
          <div className="p-12 text-center text-gray-600">
            <p className="mb-4">No orders yet</p>
            <button
              onClick={() => navigate('/')}
              className="bg-black text-white px-6 py-3 font-bold hover:bg-gray-800"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="divide-y-2 divide-black">
            {orders.map(order => (
              <div key={order.id} className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-bold text-lg">Order #{order.id.slice(0, 8)}</p>
                    <p className="text-sm text-gray-600">
                      {new Date(order.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">${Number(order.total_amount).toFixed(2)}</p>
                    <p className="text-sm uppercase text-gray-600">
                      {order.payment_method}
                    </p>
                  </div>
                  <div>
                    <span className="px-4 py-2 bg-black text-white font-bold uppercase text-sm">
                      {order.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
