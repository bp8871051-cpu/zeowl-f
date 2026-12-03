'use client';

import React, { useEffect, useState } from 'react';
import { Target, FileText, Cog, BarChart3, Rocket } from 'lucide-react';
import ProcessStep from './ProcessStep';

export const processSteps = [
  {
    number: '01',
    title: 'Understand\nYour Goals',
    icon: Target,
    key: 'understand',
    description: 'Deep dive into your business vision and key deliverables.',
  },
  {
    number: '02',
    title: 'Plan\nStrategy',
    icon: FileText,
    key: 'plan',
    description: 'Roadmap, technical architecture, and milestone scoping.',
  },
  {
    number: '03',
    title: 'Design\n& Develop',
    icon: Cog,
    key: 'develop',
    description: 'Precision UX/UI design and high-performance engineering.',
  },
  {
    number: '04',
    title: 'Review\n& Optimize',
    icon: BarChart3,
    key: 'optimize',
    description: 'Thorough QA testing, performance tuning, and metrics review.',
  },
  {
    number: '05',
    title: 'Grow\nTogether',
    icon: Rocket,
    key: 'grow',
    description: 'Seamless deployment, monitoring, and scaling support.',
  },
];

export default function ProcessTimeline({
  timelineRef,
  stepsRef,
  activeStep: externalActiveStep = -1,
  setActiveStep: setExternalActiveStep,
}) {
  const [currentStep, setCurrentStep] = useState(0);

  // 6.5s per cycle for clear, beautiful continuous visibility
  const CYCLE_DURATION = 6500;

  useEffect(() => {
    const startTime = Date.now();

    const interval = setInterval(() => {
      const elapsed = (Date.now() - startTime) % CYCLE_DURATION;
      // Steps 01 to 05 correspond to 0% to 100% of the timeline line
      if (elapsed < 1300) {
        setCurrentStep(0);
      } else if (elapsed < 2600) {
        setCurrentStep(1);
      } else if (elapsed < 3900) {
        setCurrentStep(2);
      } else if (elapsed < 5200) {
        setCurrentStep(3);
      } else {
        setCurrentStep(4);
      }
    }, 60);

    return () => clearInterval(interval);
  }, []);

  const activeIndex = externalActiveStep >= 0 ? externalActiveStep : currentStep;

  return (
    <div
      ref={timelineRef}
      className="process-timeline-container w-full relative z-20 select-none"
    >
      {/* ======================================================== */}
      {/* DESKTOP TIMELINE: 5 Equally Spaced Steps                 */}
      {/* ======================================================== */}
      <div className="hidden md:grid grid-cols-5 gap-2 lg:gap-3 xl:gap-5 w-full relative items-start">
        {/* SVG Connecting Timeline Line with continuous active orange flow */}
        <div
          className="absolute left-0 right-0 w-full pointer-events-none z-0"
          style={{ top: '60px', height: '24px' }}
        >
          <svg
            className="w-full h-full overflow-visible"
            viewBox="0 0 1000 24"
            fill="none"
            preserveAspectRatio="none"
          >
            <defs>
              {/* Dynamic infinitely shifting linear gradient (100% pure orange) */}
              <linearGradient id="activeOrangeStream" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0066FF" stopOpacity="0.25">
                  <animate
                    attributeName="offset"
                    values="-0.35; 1.0"
                    dur="5.5s"
                    repeatCount="indefinite"
                  />
                </stop>
                <stop offset="15%" stopColor="#0066FF" stopOpacity="0.85">
                  <animate
                    attributeName="offset"
                    values="-0.2; 1.15"
                    dur="5.5s"
                    repeatCount="indefinite"
                  />
                </stop>
                <stop offset="25%" stopColor="#00D2FF" stopOpacity="1">
                  <animate
                    attributeName="offset"
                    values="-0.1; 1.25"
                    dur="5.5s"
                    repeatCount="indefinite"
                  />
                </stop>
                <stop offset="35%" stopColor="#0066FF" stopOpacity="0.85">
                  <animate
                    attributeName="offset"
                    values="0.0; 1.35"
                    dur="5.5s"
                    repeatCount="indefinite"
                  />
                </stop>
                <stop offset="50%" stopColor="#0066FF" stopOpacity="0.25">
                  <animate
                    attributeName="offset"
                    values="0.15; 1.5"
                    dur="5.5s"
                    repeatCount="indefinite"
                  />
                </stop>
              </linearGradient>

              {/* Glowing High-Tech Orange Laser Filter */}
              <filter id="activeOrangeGlow" x="-20%" y="-150%" width="140%" height="400%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Base Continuous Background Connecting Line (Solid Orange) */}
            <path
              d="M 100 12 L 900 12"
              stroke="#0066FF"
              strokeWidth="2.5"
              strokeOpacity="0.4"
            />

            {/* CONTINUOUS FLOWING ORANGE ENERGY STREAM (NO ARROWS) */}
            {/* 1. Outer Soft Glow Halo */}
            <path
              d="M 100 12 L 900 12"
              stroke="url(#activeOrangeStream)"
              strokeWidth="6"
              filter="url(#activeOrangeGlow)"
              strokeLinecap="round"
              opacity="0.95"
            />

            {/* 2. Intense Bright Core Stream */}
            <path
              d="M 100 12 L 900 12"
              stroke="url(#activeOrangeStream)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* 5 Process Steps */}
        {processSteps.map((step, idx) => (
          <div key={step.key} className="w-full flex justify-center relative z-10">
            <ProcessStep
              number={step.number}
              icon={step.icon}
              title={step.title}
              description={step.description}
              isActive={activeIndex === idx}
              stepRef={(el) => (stepsRef.current[idx] = el)}
              onSelect={() => {
                if (setExternalActiveStep) setExternalActiveStep(idx);
                setCurrentStep(idx);
              }}
            />
          </div>
        ))}
      </div>

      {/* ======================================================== */}
      {/* MOBILE VERTICAL TIMELINE (flex md:hidden)               */}
      {/* ======================================================== */}
      <div className="flex md:hidden flex-col items-start gap-6 relative w-full px-2">
        {/* Vertical SVG Connecting Line with active vertical flow */}
        <div className="absolute left-[39px] top-9 bottom-10 w-4 pointer-events-none z-0">
          <svg
            className="w-full h-full overflow-visible"
            viewBox="0 0 16 420"
            fill="none"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="vActiveOrangeStream" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0066FF" stopOpacity="0.25">
                  <animate attributeName="offset" values="-0.35; 1.0" dur="5.5s" repeatCount="indefinite" />
                </stop>
                <stop offset="20%" stopColor="#00D2FF" stopOpacity="1">
                  <animate attributeName="offset" values="-0.15; 1.2" dur="5.5s" repeatCount="indefinite" />
                </stop>
                <stop offset="40%" stopColor="#0066FF" stopOpacity="0.25">
                  <animate attributeName="offset" values="0.05; 1.4" dur="5.5s" repeatCount="indefinite" />
                </stop>
              </linearGradient>

              <filter id="vActiveOrangeGlow" x="-100%" y="-20%" width="300%" height="140%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Base vertical line */}
            <line
              x1="8"
              y1="0"
              x2="8"
              y2="420"
              stroke="#0066FF"
              strokeWidth="2.5"
              strokeOpacity="0.4"
            />

            {/* Vertical Flowing Orange Beam */}
            <line
              x1="8"
              y1="0"
              x2="8"
              y2="420"
              stroke="url(#vActiveOrangeStream)"
              strokeWidth="5.5"
              strokeLinecap="round"
              filter="url(#vActiveOrangeGlow)"
              opacity="0.95"
            />

            {/* Vertical Flowing Core */}
            <line
              x1="8"
              y1="0"
              x2="8"
              y2="420"
              stroke="url(#vActiveOrangeStream)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* 5 Vertical Step Rows */}
        {processSteps.map((step, idx) => (
          <div
            key={`mobile-${step.key}`}
            className="flex items-center gap-4 relative z-10 w-full cursor-pointer"
            onClick={() => {
              if (setExternalActiveStep) setExternalActiveStep(idx);
              setCurrentStep(idx);
            }}
          >
            <div className="w-[60px] flex-shrink-0 flex justify-center">
              <ProcessStep
                number={step.number}
                icon={step.icon}
                title=""
                description={step.description}
                isActive={activeIndex === idx}
                stepRef={(el) => (stepsRef.current[idx + 5] = el)}
                onSelect={() => {
                  if (setExternalActiveStep) setExternalActiveStep(idx);
                  setCurrentStep(idx);
                }}
              />
            </div>
            <div className="text-left flex-1 pb-1">
              <h4
                className={`font-bold text-base leading-snug transition-colors duration-500 ${
                  activeIndex === idx ? 'text-[#0066FF]' : 'text-white'
                }`}
                style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
              >
                {step.title.replace('\n', ' ')}
              </h4>
              <p
                className="text-xs text-white/80 mt-1 leading-relaxed"
                style={{ fontFamily: 'var(--font-inter), sans-serif' }}
              >
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
