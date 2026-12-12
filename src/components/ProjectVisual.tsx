import React from 'react';
import { Project } from '../data/projects';
import { BookOpen, WifiOff, ThermometerSnowflake, Flame, Trash2, Droplets, LineChart, Play } from 'lucide-react';
import { NavLink } from 'react-router-dom';

interface ProjectVisualProps {
  project: Project;
  compact?: boolean;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ project }) => {
  switch (project.visualType) {
    case 'ncert':
      return (
        <div className="bg-canvas dark:bg-canvas-dark border border-editorial dark:border-border-dark rounded-xl p-4 sm:p-5 space-y-3 font-sans text-xs">
          <div className="flex items-center justify-between border-b border-editorial dark:border-border-dark pb-2 text-ink-muted font-mono text-[11px]">
            <span className="flex items-center space-x-1.5 font-semibold text-vermilion">
              <BookOpen size={14} />
              <span>NCERT Class 11 Physics · Chapter 3</span>
            </span>
            <span className="bg-surface dark:bg-surface-dark px-2 py-0.5 rounded text-[10px] text-ink-secondary dark:text-ink-muted border border-border-subtle dark:border-border-dark">CBSE Pattern</span>
          </div>
          <div className="p-3 bg-surface dark:bg-surface-dark rounded-lg space-y-1.5 border border-border-subtle dark:border-border-dark">
            <div className="font-mono text-[10px] text-ink-muted uppercase">Interactive Flashcard</div>
            <div className="font-semibold text-ink dark:text-canvas text-sm">State the Work-Energy Theorem and derive its vector form.</div>
            <div className="text-ink-secondary dark:text-ink-muted text-[11px] leading-relaxed">
              "The net work done by all forces acting on a body equals the change in its kinetic energy..."
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted pt-1">
            <span>Indexed Document Chunk #412</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">Active RAG Query</span>
          </div>
        </div>
      );

    case 'offline-app':
      return (
        <div className="bg-canvas-dark text-canvas border border-editorial-dark rounded-xl p-4 sm:p-5 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-border-dark pb-2 text-ink-muted-on-dark text-[11px]">
            <span className="flex items-center space-x-1.5 text-amber-400 font-semibold">
              <WifiOff size={14} />
              <span>OFFLINE MODE ACTIVE</span>
            </span>
            <span className="text-slate-400">ONNX Model</span>
          </div>
          <div className="p-3 bg-surface-dark rounded-lg space-y-1 border border-border-dark text-slate-200">
            <div className="text-[10px] text-amber-400 uppercase">// On-Device Query</div>
            <div className="text-xs font-semibold text-canvas">"Derive the formula for centripetal acceleration."</div>
            <div className="text-[11px] text-slate-300 pt-1">
              a_c = v² / r = ω²r (Computed on local model)
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
            <span>Zero Network Calls</span>
            <span className="text-emerald-400">SQLite Vector Cache</span>
          </div>
        </div>
      );

    case 'frostalert':
      return (
        <div className="bg-canvas dark:bg-canvas-dark border border-editorial dark:border-border-dark rounded-xl p-4 sm:p-5 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-editorial dark:border-border-dark pb-2 text-ink-muted text-[11px]">
            <span className="flex items-center space-x-1.5 font-semibold text-sky-700 dark:text-sky-400">
              <ThermometerSnowflake size={14} />
              <span>ESP32 Sensor Telemetry</span>
            </span>
            <span className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded text-[10px] border border-emerald-200 dark:border-emerald-800/50">GSM Solar Node</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 bg-surface dark:bg-surface-dark rounded-lg border border-border-subtle dark:border-border-dark">
              <div className="text-[10px] text-ink-muted">Soil Temp</div>
              <div className="font-bold text-ink dark:text-canvas text-sm mt-0.5">2.4°C</div>
            </div>
            <div className="p-2 bg-surface dark:bg-surface-dark rounded-lg border border-border-subtle dark:border-border-dark">
              <div className="text-[10px] text-ink-muted">Dew Point</div>
              <div className="font-bold text-amber-600 dark:text-amber-400 text-sm mt-0.5">0.8°C</div>
            </div>
            <div className="p-2 bg-surface dark:bg-surface-dark rounded-lg border border-border-subtle dark:border-border-dark">
              <div className="text-[10px] text-ink-muted">Status</div>
              <div className="font-bold text-vermilion text-xs mt-1">WARNING</div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] text-ink-muted pt-1">
            <span>Telemetry: 15s interval</span>
            <span className="text-amber-700 dark:text-amber-400">SMS Alert Trigger Active</span>
          </div>
        </div>
      );

    case 'would-you-rather':
      return (
        <div className="bg-canvas dark:bg-canvas-dark border-2 border-vermilion/40 rounded-xl p-4 sm:p-5 space-y-3 font-sans text-xs relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-editorial dark:border-border-dark pb-2">
            <span className="flex items-center space-x-1.5 font-editorial font-bold text-vermilion text-sm">
              <Flame size={16} />
              <span>Interactive Game Preview</span>
            </span>
            <span className="font-mono text-[10px] bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 px-2.5 py-0.5 rounded-full font-bold border border-emerald-200 dark:border-emerald-800/50">
              Playable Demo
            </span>
          </div>
          <div className="p-3 bg-surface dark:bg-surface-dark rounded-lg border border-border-subtle dark:border-border-dark space-y-2">
            <div className="font-mono text-[10px] text-ink-muted uppercase">Dilemma #1</div>
            <div className="font-semibold text-ink dark:text-canvas text-xs">
              "Only write C++ without pointers OR explain APIs to your aunt using cooking metaphors?"
            </div>
          </div>
          <NavLink
            to="/work/would-you-rather-roast"
            className="w-full py-2 rounded-lg bg-transparent border border-ink/25 dark:border-canvas/25 text-ink dark:text-canvas font-mono text-[11px] font-bold hover:border-vermilion hover:text-vermilion dark:hover:border-vermilion dark:hover:text-vermilion transition-colors duration-200 flex items-center justify-center space-x-1.5"
          >
            <Play size={12} />
            <span>Play the game now →</span>
          </NavLink>
        </div>
      );

    case 'dustbin':
      return (
        <div className="bg-canvas dark:bg-canvas-dark border border-editorial dark:border-border-dark rounded-xl p-4 sm:p-5 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-editorial dark:border-border-dark pb-2 text-ink-muted text-[11px]">
            <span className="flex items-center space-x-1.5 font-semibold text-ink dark:text-canvas">
              <Trash2 size={14} />
              <span>Arduino UNO Circuit Schematic</span>
            </span>
            <span className="bg-surface dark:bg-surface-dark px-2 py-0.5 rounded text-[10px] text-ink-secondary dark:text-ink-muted border border-border-subtle dark:border-border-dark">Embedded C++</span>
          </div>
          <div className="p-3 bg-surface dark:bg-surface-dark rounded-lg space-y-1.5 border border-border-subtle dark:border-border-dark text-[11px]">
            <div className="flex justify-between text-ink-secondary dark:text-ink-muted">
              <span>HC-SR04 Distance:</span>
              <span className="font-bold text-ink dark:text-canvas">&lt; 20 cm trigger</span>
            </div>
            <div className="flex justify-between text-ink-secondary dark:text-ink-muted">
              <span>Servo Actuation:</span>
              <span className="font-bold text-ink dark:text-canvas">0° → 180° (Open)</span>
            </div>
            <div className="flex justify-between text-ink-secondary dark:text-ink-muted">
              <span>Auto-Close Delay:</span>
              <span className="font-bold text-ink dark:text-canvas">3.5 seconds</span>
            </div>
          </div>
        </div>
      );

    case 'watering':
      return (
        <div className="bg-canvas dark:bg-canvas-dark border border-editorial dark:border-border-dark rounded-xl p-4 sm:p-5 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-editorial dark:border-border-dark pb-2 text-ink-muted text-[11px]">
            <span className="flex items-center space-x-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
              <Droplets size={14} />
              <span>Closed-Loop Moisture Logic</span>
            </span>
            <span className="bg-surface dark:bg-surface-dark px-2 py-0.5 rounded text-[10px] text-ink-secondary dark:text-ink-muted border border-border-subtle dark:border-border-dark">5V Relay</span>
          </div>
          <div className="p-3 bg-surface dark:bg-surface-dark rounded-lg space-y-1.5 border border-border-subtle dark:border-border-dark text-[11px]">
            <div className="text-ink-secondary dark:text-ink-muted">
              Capacitive Sensor ──► Threshold Check ──► 5V Relay Pump
            </div>
            <div className="flex justify-between text-ink dark:text-canvas font-semibold pt-1">
              <span>Moisture Level: 38%</span>
              <span className="text-emerald-700 dark:text-emerald-400">Pump Trigger: ACTIVE</span>
            </div>
          </div>
        </div>
      );

    case 'progress':
      return (
        <div className="bg-canvas dark:bg-canvas-dark border border-editorial dark:border-border-dark rounded-xl p-4 sm:p-5 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-editorial dark:border-border-dark pb-2 text-ink-muted text-[11px]">
            <span className="flex items-center space-x-1.5 font-semibold text-sky-700 dark:text-sky-400">
              <LineChart size={14} />
              <span>Academic Trajectory Dashboard</span>
            </span>
            <span className="bg-surface dark:bg-surface-dark px-2 py-0.5 rounded text-[10px] text-ink-secondary dark:text-ink-muted border border-border-subtle dark:border-border-dark">Recharts UI</span>
          </div>
          <div className="p-3 bg-surface dark:bg-surface-dark rounded-lg border border-border-subtle dark:border-border-dark space-y-2 text-[11px]">
            <div className="flex justify-between text-ink dark:text-canvas font-semibold">
              <span>Physics Revision Streak:</span>
              <span className="text-vermilion">14 Days</span>
            </div>
            <div className="w-full bg-canvas dark:bg-canvas-dark h-2 rounded-full overflow-hidden border border-editorial dark:border-border-dark">
              <div className="bg-vermilion h-full w-[78%]" />
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
};
