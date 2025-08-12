'use client';

import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  FastForward,
  Rewind,
  RotateCcw,
} from 'lucide-react';
import { Label } from '../ui/label';

interface ControlsProps {
  controls: {
    play: () => void;
    pause: () => void;
    stepForward: () => void;
    stepBackward: () => void;
    reset: () => void;
    changeSpeed: (speed: number) => void;
  };
  state: {
    isPlaying: boolean;
    currentStepIndex: number;
    totalSteps: number;
  };
}

export function Controls({ controls, state }: ControlsProps) {
  const isAtStart = state.currentStepIndex === 0;
  const isAtEnd = state.currentStepIndex === state.totalSteps - 1;

  return (
    <div className="flex items-center justify-between gap-6 p-3 px-6">
       <div className="flex items-center gap-2">
            <Button
            variant="ghost"
            onClick={controls.reset}
            disabled={isAtStart}
            aria-label="Reset"
            >
            <RotateCcw className="w-5 h-5 mr-2" />
            Reset
            </Button>
      </div>

      <div className="flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
            <Button
            variant="ghost"
            size="icon"
            onClick={controls.stepBackward}
            disabled={isAtStart}
            aria-label="Step Backward"
            >
            <SkipBack className="w-6 h-6" />
            </Button>

            {state.isPlaying ? (
            <Button
                size="icon"
                onClick={controls.pause}
                aria-label="Pause"
                className="w-12 h-12 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full shadow-lg"
            >
                <Pause className="w-6 h-6" />
            </Button>
            ) : (
            <Button
                size="icon"
                onClick={controls.play}
                disabled={isAtEnd}
                aria-label="Play"
                className="w-12 h-12 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full shadow-lg"
            >
                <Play className="w-6 h-6" />
            </Button>
            )}

            <Button
            variant="ghost"
            size="icon"
            onClick={controls.stepForward}
            disabled={isAtEnd}
            aria-label="Step Forward"
            >
            <SkipForward className="w-6 h-6" />
            </Button>
        </div>
        <div className="flex items-center gap-4 w-48">
            <Rewind className="w-5 h-5 text-muted-foreground" />
            <div className="w-full">
                <Slider
                    defaultValue={[50]}
                    max={100}
                    step={1}
                    onValueChange={(value) => controls.changeSpeed(value[0])}
                />
            </div>
            <FastForward className="w-5 h-5 text-muted-foreground" />
        </div>
      </div>
      <div className="text-sm text-muted-foreground min-w-[100px] text-right">
        Step {state.currentStepIndex + 1} / {state.totalSteps}
      </div>
    </div>
  );
}
