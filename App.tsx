import React, { useState, useCallback } from 'react';
import { AnalysisResult } from './types.ts';
import { analyzeRates } from './services/geminiService.ts';
import Header from './components/Header.tsx';
import Footer from './components/Footer.tsx';
import RateAnalyzerForm from './components/RateAnalyzerForm.tsx';
import ResultsDisplay from './components/ResultsDisplay.tsx';
import LoadingSpinner from './components/Loadingspinner.tsx';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async (product: string, locality: string, reviews: string) => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeRates(product, locality, reviews);
      setAnalysisResult(result);
    } catch (err) {
      console.error(err);
      setError('An error occurred while analyzing the reviews. Please check your inputs or try again later.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleReset = useCallback(() => {
    setAnalysisResult(null);
    setError(null);
    setIsLoading(false);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-gray-900 to-slate-800 text-gray-100 font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500 mb-2">
              Discover Fair Local Prices
            </h1>
            <p className="text-lg text-gray-400">
              Paste customer reviews to get an AI-powered price analysis for any product or service.
            </p>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl shadow-2xl shadow-sky-900/20 p-6 md:p-8 border border-sky-500/20">
            {!analysisResult && !isLoading && !error && (
              <RateAnalyzerForm onSubmit={handleAnalyze} isLoading={isLoading} />
            )}

            {isLoading && (
              <div className="flex flex-col items-center justify-center space-y-4 min-h-[300px]">
                <LoadingSpinner />
                <p className="text-sky-300 animate-pulse">AI is analyzing reviews...</p>
              </div>
            )}

            {error && !isLoading && (
              <div className="text-center text-red-400 bg-red-900/20 p-6 rounded-lg min-h-[300px] flex flex-col justify-center items-center">
                <p className="text-xl font-semibold mb-4">Analysis Failed</p>
                <p>{error}</p>
                <button
                  onClick={handleReset}
                  className="mt-6 bg-red-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-red-600 transition-colors duration-300"
                >
                  Try Again
                </button>
              </div>
            )}

            {analysisResult && !isLoading && (
              <ResultsDisplay result={analysisResult} onReset={handleReset} />
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;