import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

export const SystemeIoForm: React.FC = () => {
  const [iframeHeight, setIframeHeight] = useState<number>(680);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  useEffect(() => {
    // Systeme.io iframe communicates its actual rendered height via postMessage
    const handleMessage = (event: MessageEvent) => {
      if (!event.data) return;

      // Check if origin or event data contains height from systeme.io
      if (typeof event.data.height === 'number' && event.data.height > 100) {
        setIframeHeight(event.data.height);
        setIsLoaded(true);
      } else if (event.data.type === 'resize' && event.data.height) {
        setIframeHeight(Number(event.data.height));
        setIsLoaded(true);
      }
    };

    window.addEventListener('message', handleMessage);

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  return (
    <div className="my-6 w-full max-w-2xl mx-auto">
      <div className="relative w-full rounded-xl overflow-hidden bg-white border border-neutral-200/90 shadow-sm min-h-[500px]">
        {/* Loading Spinner until iframe signals ready */}
        {!isLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-neutral-50/90 z-10">
            <Loader2 className="w-8 h-8 text-red-600 animate-spin mb-3" />
            <p className="text-sm font-medium text-neutral-600 font-sans">
              Loading advice form...
            </p>
          </div>
        )}

        {/* Official Systeme.io Form Iframe */}
        <iframe
          id="systemeio-iframe-main"
          src="https://wealthyemmanuelifenna.systeme.io/public/47805475fc7c0073716b641d21cfb4ce30888906/show#systemeio-iframe-main"
          title="How to Turn a Review Letter into Persuasive Affiliate Copy Advice Form"
          scrolling="no"
          className="w-full transition-all duration-200"
          style={{
            width: '100%',
            height: `${iframeHeight}px`,
            border: 0,
            display: 'block',
            margin: '0 auto',
            overflow: 'hidden'
          }}
          onLoad={() => setIsLoaded(true)}
        />
      </div>
    </div>
  );
};
