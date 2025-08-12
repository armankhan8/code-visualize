'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import type { AlgorithmData } from '@/types';

const INITIAL_SPEED = 500; // ms per step

export function useVisualization(algorithm: AlgorithmData) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalSteps = algorithm.trace.length;
  const currentStep = algorithm.trace[currentStepIndex];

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
    if (isPlaying) {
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
  
  // Reset index if algorithm changes
  useEffect(() => {
    setCurrentStepIndex(0);
    setIsPlaying(false);
  }, [algorithm]);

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
