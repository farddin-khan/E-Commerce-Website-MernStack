import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Counter } from '../components/Features/Counter';
import { useAuth } from '../contexts/AuthContext';

export const CounterPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/auth');
    }
  }, [user, navigate]);

  return (
    <div className="container mx-auto px-4 py-8">
      <Counter />
    </div>
  );
};
