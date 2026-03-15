import { ThemeType } from '../types';

interface DynamicBackgroundProps {
  theme: ThemeType;
}

export function DynamicBackground({ theme }: DynamicBackgroundProps) {
  if (theme === 'default') {
    return <div className="fixed inset-0 bg-[#1A1A1C] z-0 pointer-events-none" />;
  }

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {theme === 'aurora' && (
        <div className="absolute inset-0 bg-aurora opacity-80 mix-blend-screen" />
      )}
      {theme === 'mesh' && (
        <div className="absolute inset-0 bg-mesh opacity-90" />
      )}
      {theme === 'ocean' && (
        <div className="absolute inset-0 bg-ocean opacity-80" />
      )}
      {theme === 'cyberpunk' && (
        <div className="absolute inset-0 bg-cyberpunk opacity-90" />
      )}
      
      {/* A subtle dark overlay to ensure text remains readable over bright themes */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
    </div>
  );
}
