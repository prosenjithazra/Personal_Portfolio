'use client';

import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { 
  LoadingContainer, 
  LogoWrapper, 
  AgencyName, 
  ProgressWrapper, 
  ProgressBar, 
  ProgressPercent 
} from '@/styles/StyledComponents/LoadingScreenWrapper';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // 1. Simulating loading percentage increment
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Increment by random amounts to feel organic
        const diff = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + diff, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      // 2. Animate page transition fade-out using GSAP
      gsap.to('.loading-screen-container', {
        opacity: 0,
        y: -30,
        duration: 0.8,
        ease: 'power3.inOut',
        delay: 0.2,
        onComplete: onComplete
      });
    }
  }, [progress, onComplete]);

  return (
    <LoadingContainer className="loading-screen-container">
      <LogoWrapper>
        <svg viewBox="0 0 100 100">
          {/* Futuristic geometric vector logo */}
          <polygon points="50,15 90,35 90,75 50,95 10,75 10,35" fill="none" stroke="currentColor" strokeWidth="3" />
          <polygon points="50,27 80,42 80,70 50,85 20,70 20,42" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
          <polygon points="50,40 65,48 65,62 50,70 35,62 35,48" fill="currentColor" opacity="0.8" />
        </svg>
        <AgencyName>NEXTGENORA</AgencyName>
      </LogoWrapper>
      
      <ProgressWrapper>
        <ProgressBar width={progress} />
      </ProgressWrapper>
      
      <ProgressPercent>{progress}%</ProgressPercent>
    </LoadingContainer>
  );
}
