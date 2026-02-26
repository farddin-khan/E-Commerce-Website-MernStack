import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Smartphone, Building2, QrCode } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

type PaymentMethod = 'upi' | 'qr' | 'netbanking' | 'card';

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cartItems, totalAmount, clearCart } = useCart();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('upi');
  const [loading, setLoading] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState({
    upiId: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    bankName: '',
    accountNumber: '',
  });

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);

    try {
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: user.id,
          total_amount: totalAmount,
          status: 'completed',
          payment_method: selectedMethod,
        })
        .select()
        .single();

      if (orderError) throw orderError;

      const orderItems = cartItems.map(item => ({
        order_id: order.id,
        product_id: item.product_id,
        quantity: item.quantity,
        price: item.product?.price || 0,
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      await clearCart();

      alert('Payment successful! Thank you for your order.');
      navigate('/dashboard');
    } catch (error) {
      alert('Payment failed. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <p className="text-xl">Please login to checkout</p>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <p className="text-xl">Your cart is empty</p>
          <button
            onClick={() => navigate('/')}
            className="mt-4 bg-black text-white px-6 py-3 font-bold hover:bg-gray-800"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold mb-4">Payment Method</h2>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              onClick={() => setSelectedMethod('upi')}
              className={`p-4 border-2 border-black font-bold flex flex-col items-center gap-2 ${
                selectedMethod === 'upi' ? 'bg-black text-white' : 'bg-white'
              }`}
            >
              <Smartphone size={32} />
              UPI
            </button>
            <button
              onClick={() => setSelectedMethod('qr')}
              className={`p-4 border-2 border-black font-bold flex flex-col items-center gap-2 ${
                selectedMethod === 'qr' ? 'bg-black text-white' : 'bg-white'
              }`}
            >
              <QrCode size={32} />
              QR Code
            </button>
            <button
              onClick={() => setSelectedMethod('netbanking')}
              className={`p-4 border-2 border-black font-bold flex flex-col items-center gap-2 ${
                selectedMethod === 'netbanking' ? 'bg-black text-white' : 'bg-white'
              }`}
            >
              <Building2 size={32} />
              Net Banking
            </button>
            <button
              onClick={() => setSelectedMethod('card')}
              className={`p-4 border-2 border-black font-bold flex flex-col items-center gap-2 ${
                selectedMethod === 'card' ? 'bg-black text-white' : 'bg-white'
              }`}
            >
              <CreditCard size={32} />
              Card
            </button>
          </div>

          <form onSubmit={handlePayment} className="bg-white border-2 border-black p-6">
            {selectedMethod === 'upi' && (
              <div>
                <label className="block text-sm font-bold mb-2">UPI ID</label>
                <input
                  type="text"
                  value={paymentDetails.upiId}
                  onChange={(e) => setPaymentDetails({ ...paymentDetails, upiId: e.target.value })}
                  placeholder="yourname@upi"
                  required
                  className="w-full px-4 py-3 border-2 border-black focus:outline-none"
                />
              </div>
            )}

            {selectedMethod === 'qr' && (
              <div className="text-center py-8">
                <div className="bg-white border-2 border-black p-8 inline-block">
                  <QrCode size={200} className="mx-auto" />
                </div>
                <p className="mt-4 font-bold">Scan QR Code with any UPI app</p>
                <p className="text-sm text-gray-600">Demo QR Code</p>
              </div>
            )}

            {selectedMethod === 'netbanking' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold mb-2">Bank Name</label>
                  <select
                    value={paymentDetails.bankName}
                    onChange={(e) => setPaymentDetails({ ...paymentDetails, bankName: e.target.value })}
                    required
                    className="w-full px-4 py-3 border-2 border-black focus:outline-none"
                  >
                    <option value="">Select Bank</option>
                    <option value="sbi">State Bank of India</option>
                    <option value="hdfc">HDFC Bank</option>
                    <option value="icici">ICICI Bank</option>
                    <option value="axis">Axis Bank</option>
                    <option value="kotak">Kotak Mahindra Bank</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Account Number</label>
                  <input
                    type="text"
                    value={paymentDetails.accountNumber}
                    onChange={(e) => setPaymentDetails({ ...paymentDetails, accountNumber: e.target.value })}
                    required
                    className="w-full px-4 py-3 border-2 border-black focus:outline-none"
                  />
                </div>
              </div>
            )}

            {selectedMethod === 'card' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold mb-2">Card Number</label>
                  <input
                    type="text"
                    value={paymentDetails.cardNumber}
                    onChange={(e) => setPaymentDetails({ ...paymentDetails, cardNumber: e.target.value })}
                    placeholder="1234 5678 9012 3456"
                    required
                    className="w-full px-4 py-3 border-2 border-black focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold mb-2">Expiry</label>
                    <input
                      type="text"
                      value={paymentDetails.cardExpiry}
                      onChange={(e) => setPaymentDetails({ ...paymentDetails, cardExpiry: e.target.value })}
                      placeholder="MM/YY"
                      required
                      className="w-full px-4 py-3 border-2 border-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">CVV</label>
                    <input
                      type="text"
                      value={paymentDetails.cardCvv}
                      onChange={(e) => setPaymentDetails({ ...paymentDetails, cardCvv: e.target.value })}
                      placeholder="123"
                      required
                      maxLength={3}
                      className="w-full px-4 py-3 border-2 border-black focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-4 font-bold text-lg hover:bg-gray-800 disabled:opacity-50 mt-6"
            >
              {loading ? 'Processing...' : `Pay $${totalAmount.toFixed(2)}`}
            </button>
          </form>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
          <div className="bg-white border-2 border-black p-6">
            <div className="space-y-4 mb-6">
              {cartItems.map(item => (
                <div key={item.id} className="flex justify-between">
                  <div>
                    <p className="font-bold">{item.product?.name}</p>
                    <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-bold">
                    ${((item.product?.price || 0) * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
            <div className="border-t-2 border-black pt-4">
              <div className="flex justify-between text-2xl font-bold">
                <span>Total:</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
