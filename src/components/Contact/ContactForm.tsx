import { useState } from 'react';
import { Mail, User, MessageSquare } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { error: dbError } = await supabase
        .from('contact_messages')
        .insert({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        });

      if (dbError) throw dbError;

      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });

      setTimeout(() => setSuccess(false), 5000);
    } catch (err: any) {
      setError(err.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-4xl font-bold mb-6 text-center">Contact Us</h2>
      <p className="text-center text-gray-600 mb-8">
        Have a question or feedback? Send us a message!
      </p>

      <div className="bg-white border-2 border-black p-8">
        {success && (
          <div className="mb-6 p-4 bg-green-100 border-2 border-green-600 text-green-800 font-bold">
            Message sent successfully! We'll get back to you soon.
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-100 border-2 border-red-600 text-red-800 font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold mb-2 flex items-center gap-2">
              <User size={18} />
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-gray-600"
            />
          </div>

          <div>
            <label className="block text-sm font-bold mb-2 flex items-center gap-2">
              <Mail size={18} />
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-gray-600"
            />
          </div>

          <div>
            <label className="block text-sm font-bold mb-2 flex items-center gap-2">
              <MessageSquare size={18} />
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-gray-600 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-4 font-bold text-lg hover:bg-gray-800 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
};
