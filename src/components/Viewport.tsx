import { useState, useRef, useEffect } from 'react';
import { Loader2, AlertTriangle } from 'lucide-react';

interface ViewportProps {
  url: string;
}

export function Viewport({ url }: ViewportProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    setLoading(true);
    setError(false);
  }, [url]);

  const handleLoad = () => {
    setLoading(false);
  };

  const handleError = () => {
    setLoading(false);
    setError(true);
  };

  return (
    <div className="relative flex-1 bg-white overflow-hidden">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-neutral-100/80 z-10">
          <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
        </div>
      )}
      
      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-neutral-100 z-20 text-neutral-600 p-8 text-center">
          <AlertTriangle className="w-12 h-12 text-amber-500 mb-4" />
          <h2 className="text-xl font-bold mb-2">Connection Refused</h2>
          <p className="max-w-md">
            The website <strong>{url}</strong> refused to connect. This is common in a simulated browser environment due to cross-origin framing restrictions (X-Frame-Options).
          </p>
          <p className="mt-4 text-sm text-neutral-500">
            Try a site that allows embedding, like Wikipedia or example.com.
          </p>
        </div>
      )}

      <iframe
        ref={iframeRef}
        src={url}
        className="w-full h-full border-none"
        onLoad={handleLoad}
        onError={handleError}
        sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
        title="Browser Viewport"
      />
    </div>
  );
}
