export const Footer = () => {
  return (
    <footer className="bg-black text-white mt-auto border-t-4 border-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">ELITE STORE</h3>
            <p className="text-gray-400">
              Your premium destination for quality products.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Shop
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Payment Methods</h4>
            <ul className="space-y-2 text-gray-400">
              <li>UPI</li>
              <li>QR Code</li>
              <li>Net Banking</li>
              <li>Credit/Debit Cards</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t-2 border-white text-center text-gray-400">
          <p>&copy; 2026 Elite Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
