'use client';

import { ParticlesProvider, Particles } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

interface ParticlesBackgroundProps {
  id?: string;
  density?: number;
  links?: boolean;
  speed?: number;
  interactive?: boolean;
}

// Define the init function outside the component so it remains stable across renders
const stableInit = async (engine: any) => {
  await loadSlim(engine);
};

export default function ParticlesBackground({
  id = "tsparticles",
  density = 60,
  links = true,
  speed = 0.8,
  interactive = true
}: ParticlesBackgroundProps) {
  return (
    <ParticlesProvider init={stableInit}>
      <Particles
        id={id}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          pointerEvents: 'none'
        }}
        options={{
          background: {
            color: {
              value: "transparent",
            },
          },
          fpsLimit: 60,
          interactivity: {
            events: {
              onClick: {
                enable: interactive,
                mode: "push",
              },
              onHover: {
                enable: interactive,
                mode: ["grab", "bubble"],
              },
              resize: {
                enable: true,
              }
            },
            modes: {
              push: {
                quantity: 3,
              },
              grab: {
                distance: 140,
                links: {
                  opacity: 0.35,
                },
              },
              bubble: {
                distance: 140,
                size: 5,
                duration: 0.4,
                opacity: 0.8,
              },
            },
          },
          particles: {
            color: {
              value: ["#22d3ee", "#6366f1"],
            },
            links: {
              color: "#6366f1",
              distance: 130,
              enable: links,
              opacity: 0.12,
              width: 1,
            },
            move: {
              direction: "none",
              enable: true,
              outModes: {
                default: "out",
              },
              random: true,
              speed: speed,
              straight: false,
            },
            number: {
              density: {
                enable: true,
                area: 800,
              },
              value: density,
            },
            opacity: {
              value: { min: 0.1, max: 0.6 },
              animation: {
                enable: true,
                speed: 1,
                sync: false
              }
            },
            shape: {
              type: "circle",
            },
            size: {
              value: { min: 1, max: 4.0 },
              animation: {
                enable: true,
                speed: 1.5,
                sync: false
              }
            },
          },
          detectRetina: true,
        } as any}
      />
    </ParticlesProvider>
  );
}
