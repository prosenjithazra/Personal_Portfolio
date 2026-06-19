'use client';

import { useEffect, useRef } from 'react';
import { Container } from '@mui/material';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Code as ReactIcon, 
  Terminal as NextIcon, 
  SettingsSystemDaydream as AngularIcon, 
  Javascript as NodeIcon, 
  DataObject as PythonIcon, 
  Smartphone as FlutterIcon, 
  PhonelinkSetup as NativeIcon, 
  Storage as MongoIcon, 
  CloudQueue as AwsIcon, 
  ViewModule as DockerIcon 
} from '@mui/icons-material';
import { 
  TechStackContainer, 
  DualGrid, 
  CanvasContainer, 
  TechContent, 
  TechGrid, 
  TechItemBadge 
} from '@/styles/StyledComponents/TechStackSectionWrapper';
import { 
  SectionSub, 
  SectionTitle, 
  SectionDesc 
} from '@/styles/StyledComponents/ServicesSectionWrapper';

gsap.registerPlugin(ScrollTrigger);

export default function TechStackSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  // 1. Three.js Tech Constellation Animation
  useEffect(() => {
    if (!canvasContainerRef.current) return;
    const container = canvasContainerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x22d3ee, 2, 30);
    pointLight.position.set(3, 3, 3);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0x6366f1, 2, 30);
    pointLight2.position.set(-3, -3, 3);
    scene.add(pointLight2);

    // Constellation setup (Spheres representing Technologies)
    const techData = [
      { color: 0x22d3ee }, // React - Cyan
      { color: 0xffffff }, // Next.js - White
      { color: 0xef4444 }, // Angular - Red
      { color: 0x22c55e }, // Node.js - Green
      { color: 0xf59e0b }, // Python - Orange/Yellow
      { color: 0x0ea5e9 }, // Flutter - Blue
      { color: 0x6366f1 }, // React Native - Indigo
      { color: 0x10b981 }, // MongoDB - Green
      { color: 0xf97316 }, // AWS - Orange
      { color: 0x0284c7 }  // Docker - Blue
    ];

    const group = new THREE.Group();
    scene.add(group);

    const sphereGeom = new THREE.SphereGeometry(0.15, 16, 16);
    const meshes: THREE.Mesh[] = [];

    // Arrange spheres in a shell
    techData.forEach((tech, i) => {
      // Golden ratio placement for distribution
      const phi = Math.acos(-1 + (2 * i) / techData.length);
      const theta = Math.sqrt(techData.length * Math.PI) * phi;
      const radius = 1.8;

      const mat = new THREE.MeshPhysicalMaterial({
        color: tech.color,
        emissive: tech.color,
        emissiveIntensity: 0.8,
        roughness: 0.1,
        metalness: 0.8,
        transparent: true,
        opacity: 0.9
      });

      const mesh = new THREE.Mesh(sphereGeom, mat);
      mesh.position.x = radius * Math.cos(theta) * Math.sin(phi);
      mesh.position.y = radius * Math.sin(theta) * Math.sin(phi);
      mesh.position.z = radius * Math.cos(phi);

      group.add(mesh);
      meshes.push(mesh);
    });

    // Create glowing connector lines between nearest spheres
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.2
    });

    for (let i = 0; i < meshes.length; i++) {
      for (let j = i + 1; j < meshes.length; j++) {
        const dist = meshes[i].position.distanceTo(meshes[j].position);
        // Connect if close enough
        if (dist < 2.5) {
          const points = [meshes[i].position, meshes[j].position];
          const lineGeom = new THREE.BufferGeometry().setFromPoints(points);
          const line = new THREE.Line(lineGeom, lineMat);
          group.add(line);
        }
      }
    }

    // Animation Loop
    let animId: number;
    const clock = new THREE.Clock();

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / width - 0.5) * 1.5;
      targetY = ((e.clientY - rect.top) / height - 0.5) * 1.5;
    };

    window.addEventListener('mousemove', onMouseMove);

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();

      // Constellation group auto rotation
      group.rotation.y = elapsed * 0.15;
      group.rotation.x = elapsed * 0.08;

      // Mouse interactive tilt
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;
      group.rotation.y += mouseX * 0.5;
      group.rotation.x += mouseY * 0.5;

      // Slight float of node scales
      meshes.forEach((m, idx) => {
        const scaleVal = 1 + Math.sin(elapsed * 2 + idx) * 0.15;
        m.scale.setScalar(scaleVal);
      });

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!canvasContainerRef.current) return;
      const w = canvasContainerRef.current.clientWidth;
      const h = canvasContainerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const observer = new ResizeObserver(handleResize);
    observer.observe(container);

    // Cleanup
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      observer.disconnect();
      sphereGeom.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // 2. GSAP Scroll Reveals
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.gsap-tech-content', 
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gsap-tech-trigger',
            start: 'top 75%',
          }
        }
      );

      gsap.fromTo('.gsap-tech-canvas-wrapper', 
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gsap-tech-trigger',
            start: 'top 75%',
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const technologies = [
    { name: 'React', icon: <ReactIcon /> },
    { name: 'Next.js', icon: <NextIcon /> },
    { name: 'Angular', icon: <AngularIcon /> },
    { name: 'Node.js', icon: <NodeIcon /> },
    { name: 'Python', icon: <PythonIcon /> },
    { name: 'Flutter', icon: <FlutterIcon /> },
    { name: 'React Native', icon: <NativeIcon /> },
    { name: 'MongoDB', icon: <MongoIcon /> },
    { name: 'AWS Cloud', icon: <AwsIcon /> },
    { name: 'Docker', icon: <DockerIcon /> }
  ];

  return (
    <TechStackContainer ref={containerRef} className="gsap-tech-trigger" id="tech">
      <Container maxWidth="xl">
        <DualGrid>
          <div className="gsap-tech-canvas-wrapper">
            <CanvasContainer ref={canvasContainerRef} />
          </div>

          <TechContent className="gsap-tech-content">
            <SectionSub>Technology Stack</SectionSub>
            <SectionTitle>Our Core Digital Stack</SectionTitle>
            <SectionDesc>
              We design robust environments using modern tools, selecting languages and ecosystems that guarantee maximum loading speeds, enterprise durability, and clean code principles.
            </SectionDesc>

            <TechGrid>
              {technologies.map((tech, idx) => (
                <TechItemBadge key={idx}>
                  {tech.icon}
                  <span>{tech.name}</span>
                </TechItemBadge>
              ))}
            </TechGrid>
          </TechContent>
        </DualGrid>
      </Container>
    </TechStackContainer>
  );
}
