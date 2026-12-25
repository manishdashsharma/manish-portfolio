import { useEffect, useRef, useState } from 'react';
import type { MixiStageHandle } from '../island/createMixiStage';

interface MixiStageProps {
  label: string;
  isAsleep?: boolean;
  className?: string;
}

const MixiStage = ({ label, isAsleep = false, className = '' }: MixiStageProps) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<MixiStageHandle | null>(null);
  const isAsleepRef = useRef(isAsleep);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    const start = async () => {
      try {
        const { createMixiStage } = await import('../island/createMixiStage');
        if (isCancelled || !stageRef.current) return;
        handleRef.current = createMixiStage(stageRef.current, isAsleepRef.current);
      } catch {
        if (!isCancelled) setHasFailed(true);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        start();
      },
      { rootMargin: '500px' }
    );
    observer.observe(stageRef.current);

    return () => {
      isCancelled = true;
      observer.disconnect();
      handleRef.current?.destroy();
      handleRef.current = null;
    };
  }, []);

  useEffect(() => {
    isAsleepRef.current = isAsleep;
    handleRef.current?.setAsleep(isAsleep);
  }, [isAsleep]);

  return (
    <div ref={stageRef} role="img" aria-label={label} className={`relative ${className}`}>
      {hasFailed && (
        <img src="/island/mixi.webp" alt="" className="w-full h-full object-contain" />
      )}
    </div>
  );
};

export default MixiStage;
