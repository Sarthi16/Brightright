import React, { useState } from 'react';
import { Sparkles } from './icons.tsx';

interface RateAnalyzerFormProps {
  onSubmit: (product: string, locality: string, reviews: string) => void;
  isLoading: boolean;
}

const RateAnalyzerForm: React.FC<RateAnalyzerFormProps> = ({ onSubmit, isLoading }) => {
  const [product, setProduct] = useState('');
  const [locality, setLocality] = useState('');
  const [reviews, setReviews] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!product.trim() || !locality.trim() || !reviews.trim()) {
      setError('All fields are required.');
      return;
    }
    if (reviews.trim().split(/\s+/).length < 20) {
      setError('Please provide more substantial review text (at least 20 words).');
      return;
    }
    setError('');
    onSubmit(product, locality, reviews);
  };

  const fillExample = () => {
    setProduct('Men\'s Haircut');
    setLocality('Downtown, San Francisco');
    setReviews(`
      "Went to The Barber Shop, they charged $65 which felt super steep for a simple cut. The quality was okay but not worth the price."
      "Found a great spot called 'Cuts & Co', paid $45 and got a fantastic fade. Highly recommend for the value."
      "My usual place raised their prices to $70. It's getting ridiculous."
      "At 'City Barbers', I paid $50. It was a decent experience, pretty standard for the area I think."
      "Avoid 'Luxury Cuts', they quoted me $85! I walked out."
      "A friend recommended a place in the Mission District, it was only $40 and the barber was a true artist. Best deal in town."
    `);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="product" className="block text-sm font-medium text-sky-300 mb-2">Product or Service</label>
          <input
            type="text"
            id="product"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            placeholder="e.g., Men's Haircut, Plumbing Leak Fix"
            className="w-full bg-slate-800/70 border border-slate-700 rounded-lg px-4 py-2 text-gray-100 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition"
            disabled={isLoading}
          />
        </div>
        <div>
          <label htmlFor="locality" className="block text-sm font-medium text-sky-300 mb-2">Locality</label>
          <input
            type="text"
            id="locality"
            value={locality}
            onChange={(e) => setLocality(e.target.value)}
            placeholder="e.g., Downtown, San Francisco"
            className="w-full bg-slate-800/70 border border-slate-700 rounded-lg px-4 py-2 text-gray-100 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition"
            disabled={isLoading}
          />
        </div>
      </div>
      <div>
        <div className="flex justify-between items-center mb-2">
          <label htmlFor="reviews" className="block text-sm font-medium text-sky-300">Customer Reviews</label>
           <button type="button" onClick={fillExample} className="text-xs text-sky-400 hover:text-sky-300 transition">Fill Example</button>
        </div>
        <textarea
          id="reviews"
          rows={8}
          value={reviews}
          onChange={(e) => setReviews(e.target.value)}
          placeholder="Paste a collection of customer reviews here..."
          className="w-full bg-slate-800/70 border border-slate-700 rounded-lg px-4 py-2 text-gray-100 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition"
          disabled={isLoading}
        />
      </div>
      {error && <p className="text-red-400 text-sm">{error}</p>}
      <div className="text-center">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full md:w-auto inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold rounded-lg shadow-lg hover:from-sky-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
        >
          <Sparkles className="w-5 h-5 mr-2" />
          {isLoading ? 'Analyzing...' : 'Analyze Rates'}
        </button>
      </div>
    </form>
  );
};

export default RateAnalyzerForm;
