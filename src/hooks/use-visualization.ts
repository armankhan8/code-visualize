
'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import type { AlgorithmData, ExecutionStep } from '@/types';

const INITIAL_SPEED = 500; // ms per step

export function useVisualization(algorithm: AlgorithmData) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  
  const trace = algorithm?.trace ?? [];
  const totalSteps = trace.length;
  const currentStep = totalSteps > 0 ? trace[currentStepIndex] : undefined;

  // Refs to hold the latest state for the interval callback, preventing stale closures
  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;

  const currentStepIndexRef = useRef(currentStepIndex);
  currentStepIndexRef.current = currentStepIndex;

  const speedRef = useRef(speed);
  speedRef.current = speed;

  const play = useCallback(() => {
    if (currentStepIndexRef.current < totalSteps - 1) {
      setIsPlaying(true);
    }
  }, [totalSteps]);

  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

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
      const timer = setInterval(() => {
        if (currentStepIndexRef.current < totalSteps - 1) {
          setCurrentStepIndex(prev => prev + 1);
        } else {
          setIsPlaying(false); // Stop playing at the end
        }
      }, speedRef.current);

      return () => clearInterval(timer);
    }
  }, [isPlaying, totalSteps]);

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
