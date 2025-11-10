import React, { useState, useEffect } from 'react';


export function CardSpotlightDemo() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    fetchQuote(controller.signal);
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /**
   * Fetch a quote.
   * @param {AbortSignal} [signal] optional AbortSignal from an AbortController
   */
  const fetchQuote = async (signal) => {
    const url = 'https://api.quotable.io/random?tags=inspirational';

    try {
      setLoading(true);
      setErrorMsg('');

      const res = await fetch(url, { signal });

      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`API returned ${res.status} ${res.statusText} — ${text}`);
      }

      const data = await res.json();
      if (!data || !data.content) throw new Error('Unexpected API response');

      setQuote(data);
    } catch (err) {
      if (err?.name === 'AbortError') {
        // fetch aborted — ignore
        return;
      }
      console.error('Error fetching quote:', err);
      setErrorMsg('Could not load quote. Please try again later.');
      setQuote({
        content: 'Keep going — you are stronger than you think.',
        author: 'Community'
      });
    } finally {
      setLoading(false);
    }
  };

  return (


     <>
     <div className="h-full flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Daily Inspiration</h3>

          {loading ? (
            <div className="flex justify-center items-center h-40">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-600"></div>
            </div>
          ) : (
            <>
              {quote ? (
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg shadow-inner">
                  <p className="text-sm md:text-base text-gray-700 italic mb-3 line-clamp-5">
                    "{quote.content}"
                  </p>
                  <p className="text-xs text-gray-600 font-semibold">— {quote.author || 'Unknown'}</p>
                </div>
              ) : (
                <p className="text-sm text-gray-500">No quote to display.</p>
              )}

              {errorMsg && <p className="text-xs text-red-500 mt-2">{errorMsg}</p>}
            </>
          )}
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={() => fetchQuote()} // call without AbortSignal for manual refresh
            className="text-purple-600 hover:text-purple-800 font-semibold underline text-sm"
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Get New Quote'}
          </button>
        </div>
      </div>
     </>

  );
}


