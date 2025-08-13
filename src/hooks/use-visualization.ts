'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import type { AlgorithmData, ExecutionStep } from '@/types';

const INITIAL_SPEED = 500; // ms per step

export function useVisualization(algorithm: AlgorithmData) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // This ensures we always have a valid trace array, even if it's empty
  const trace = algorithm?.trace ?? [];
  const totalSteps = trace.length;
  const currentStep = totalSteps > 0 ? trace[currentStepIndex] : undefined;

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const play = useCallback(() => {
    if (currentStepIndex < totalSteps - 1) {
      setIsPlaying(true);
    }
  }, [currentStepIndex, totalSteps]);

  const pause = useCallback(() => {
    setIsPlaying(false);
    stopTimer();
  }, [stopTimer]);

  const stepForward = useCallback(() => {
    pause();
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    }
  }, [pause, currentStepIndex, totalSteps]);

  const stepBackward = useCallback(() => {
    pause();
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  }, [pause, currentStepIndex]);
  
  const reset = useCallback(() => {
    pause();
    setCurrentStepIndex(0);
  }, [pause]);

  const changeSpeed = useCallback((newSpeedValue: number) => {
      // slider values are inverted, 100 is fast, 0 is slow
      const newSpeed = (100 - newSpeedValue) * 15 + 50; // map 0-100 to 1550-50
      setSpeed(newSpeed);
  }, []);

  useEffect(() => {
    if (isPlaying && totalSteps > 0) {
      stopTimer();
      timerRef.current = setInterval(() => {
        setCurrentStepIndex((prev) => {
          if (prev < totalSteps - 1) {
            return prev + 1;
          } else {
            stopTimer();
            setIsPlaying(false);
            return prev;
          }
        });
      }, speed);
    } else {
      stopTimer();
    }
    return stopTimer;
  }, [isPlaying, speed, totalSteps, stopTimer]);
  
  // Reset index if algorithm changes and on mount
  useEffect(() => {
    reset();
  }, [algorithm, reset]);

  return {
    currentStep,
    algorithm,
    state: {
      isPlaying,
      currentStepIndex,
      totalSteps,
    },
    controls: {
      play,
      pause,
      stepForward,
      stepBackward,
      reset,
      changeSpeed,
    },
  };
}
