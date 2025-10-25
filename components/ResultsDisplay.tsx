import React from 'react';
import { AnalysisResult, KeyQuote } from '../types.ts';
import { RefreshCw, MessageSquareQuote, CheckCircle2, AlertTriangle, XCircle } from './icons.tsx';

const SentimentIcon: React.FC<{ sentiment: KeyQuote['sentiment'] }> = ({ sentiment }) => {
  switch (sentiment) {
    case 'Positive':
      return <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />;
    case 'Negative':
      return <XCircle className="w-5 h-5 text-red-400 flex-shrink-0" />;
    default:
      return <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0" />;
  }
};

const ConfidenceBar: React.FC<{ score: number }> = ({ score }) => {
    const barColor = score > 75 ? 'bg-green-500' : score > 50 ? 'bg-yellow-500' : 'bg-red-500';
    return (
        <div className="w-full bg-slate-700 rounded-full h-2.5">
            <div className={`${barColor} h-2.5 rounded-full`} style={{ width: `${score}%` }}></div>
        </div>
    );
};

const ResultsDisplay: React.FC<{ result: AnalysisResult; onReset: () => void; }> = ({ result, onReset }) => {
  const { priceRange, summary, keyQuotes, confidenceScore } = result;

  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-center text-sky-300 mb-6">Analysis Complete</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                <h3 className="font-semibold text-gray-400 mb-2">Suggested Price Range</h3>
                <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-sky-400">
                    {priceRange.low && priceRange.high
                        ? `${priceRange.currency}${priceRange.low} - ${priceRange.currency}${priceRange.high}`
                        : `Undetermined`
                    }
                </p>
            </div>
             <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                <h3 className="font-semibold text-gray-400 mb-3">Confidence Score</h3>
                <ConfidenceBar score={confidenceScore} />
                <p className="text-lg font-bold text-gray-200 mt-2">{confidenceScore}%</p>
            </div>
        </div>
      </div>
      
      <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
        <h3 className="text-lg font-semibold text-sky-400 mb-3">Pricing Summary</h3>
        <p className="text-gray-300 leading-relaxed">{summary}</p>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-sky-400 mb-4 flex items-center">
            <MessageSquareQuote className="w-5 h-5 mr-2" />
            Key Quotes from Reviews
        </h3>
        <div className="space-y-4">
          {keyQuotes.map((q, index) => (
            <div key={index} className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 flex items-start space-x-4">
              <SentimentIcon sentiment={q.sentiment} />
              <blockquote className="text-gray-300 italic">
                "{q.quote}"
              </blockquote>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center pt-4">
        <button
          onClick={onReset}
          className="inline-flex items-center px-6 py-2 bg-gray-600 text-white font-bold rounded-lg hover:bg-gray-700 transition-colors duration-300"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          New Analysis
        </button>
      </div>
    </div>
  );
};

export default ResultsDisplay;
