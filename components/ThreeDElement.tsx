'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeDElement() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    let width = container.clientWidth || 500;
    let height = container.clientHeight || 400;

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    const initialAspect = width / height;
    camera.position.z = initialAspect < 1.15 ? 7.2 * (1.15 / initialAspect) : 7.2;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.25);
    scene.add(ambientLight);

    const pointLightCyan = new THREE.PointLight(0x22d3ee, 3, 20);
    pointLightCyan.position.set(-3, 3, 2);
    scene.add(pointLightCyan);

    const pointLightIndigo = new THREE.PointLight(0x6366f1, 3.5, 20);
    pointLightIndigo.position.set(3, -2, 2);
    scene.add(pointLightIndigo);

    const pointLightGold = new THREE.PointLight(0xeab308, 2.5, 15);
    pointLightGold.position.set(0, 4, 3);
    scene.add(pointLightGold);

    // Main Workspace Group
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 5. Glassmorphic Desktop Laptop (Screen + Base)
    const browserGroup = new THREE.Group();
    browserGroup.position.set(-0.4, 0.25, 0);
    mainGroup.add(browserGroup);

    // Browser Glass Screen Plate
    const baseGeom = new THREE.BoxGeometry(3.2, 2.0, 0.08);
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.1,
      roughness: 0.15,
      transmission: 0.75,
      ior: 1.5,
      thickness: 0.2,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide
    });
    const browserBase = new THREE.Mesh(baseGeom, glassMaterial);
    browserGroup.add(browserBase);

    // Glowing Holographic Wireframe Outline
    const browserWireMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });
    const browserWire = new THREE.Mesh(baseGeom, browserWireMat);
    browserWire.scale.set(1.012, 1.012, 1.012);
    browserGroup.add(browserWire);

    // Laptop Keyboard Base Plate (Tilted forward to represent keyboard area)
    const keyboardBaseGeom = new THREE.BoxGeometry(3.2, 0.06, 1.8);
    const keyboardBaseMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.8,
      roughness: 0.2
    });
    const keyboardBase = new THREE.Mesh(keyboardBaseGeom, keyboardBaseMat);
    keyboardBase.position.set(0, -1.06, 0.8);
    keyboardBase.rotation.x = Math.PI / 2.3; // Tilted flat angle
    browserGroup.add(keyboardBase);

    const keyboardWire = new THREE.Mesh(keyboardBaseGeom, browserWireMat);
    keyboardWire.position.copy(keyboardBase.position);
    keyboardWire.rotation.copy(keyboardBase.rotation);
    keyboardWire.scale.set(1.008, 1.008, 1.008);
    browserGroup.add(keyboardWire);

    // Recessed Keypad Panel
    const keypadPanelGeom = new THREE.BoxGeometry(2.7, 0.01, 1.0);
    const keypadPanelMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
    const keypadPanel = new THREE.Mesh(keypadPanelGeom, keypadPanelMat);
    keypadPanel.position.set(0, -1.03, 0.72);
    keypadPanel.rotation.x = Math.PI / 2.3;
    browserGroup.add(keypadPanel);

    // Glowing Trackpad
    const trackpadGeom = new THREE.BoxGeometry(0.7, 0.01, 0.35);
    const trackpadMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.2,
      roughness: 0.1
    });
    const trackpad = new THREE.Mesh(trackpadGeom, trackpadMat);
    trackpad.position.set(0, -1.03, 1.35);
    trackpad.rotation.x = Math.PI / 2.3;
    browserGroup.add(trackpad);

    // Glowing Cyan/Indigo Outer Border
    const borderGeom = new THREE.BoxGeometry(3.22, 2.02, 0.09);
    const borderMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const browserBorder = new THREE.Mesh(borderGeom, borderMat);
    browserGroup.add(browserBorder);

    // Window Controls (Red, Yellow, Green glowing spheres)
    const dotGeom = new THREE.SphereGeometry(0.045, 16, 16);
    const controlColors = [0xef4444, 0xf59e0b, 0x10b981];
    controlColors.forEach((color, i) => {
      const dotMat = new THREE.MeshStandardMaterial({ 
        color, 
        emissive: color,
        emissiveIntensity: 0.8,
        roughness: 0.1 
      });
      const dot = new THREE.Mesh(dotGeom, dotMat);
      dot.position.set(-1.35 + (i * 0.15), 0.85, 0.06);
      browserGroup.add(dot);
    });

    // Address Bar
    const addressBarGeom = new THREE.BoxGeometry(1.5, 0.12, 0.03);
    const addressBarMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      transmission: 0.5,
      transparent: true,
      opacity: 0.8,
      roughness: 0.2
    });
    const addressBar = new THREE.Mesh(addressBarGeom, addressBarMat);
    addressBar.position.set(0.2, 0.85, 0.06);
    browserGroup.add(addressBar);

    // Fake Address Text Lines
    const textBarGeom = new THREE.BoxGeometry(0.8, 0.03, 0.01);
    const textBarMat = new THREE.MeshBasicMaterial({ color: 0x475569 });
    const textBar = new THREE.Mesh(textBarGeom, textBarMat);
    textBar.position.set(0.2, 0.85, 0.08);
    browserGroup.add(textBar);

    // 6. 3D Code Editor (Inside Browser Left side)
    const codeLinesGroup = new THREE.Group();
    browserGroup.add(codeLinesGroup);

    const lineGeomBase = new THREE.CapsuleGeometry(0.018, 1.0, 4, 8);
    const lineData = [
      { indent: 0, length: 0.45, color: 0x6366f1 },
      { indent: 0.5, length: 0.35, color: 0x22d3ee },
      { indent: 0.9, length: 0.25, color: 0xffffff },
      { indent: 1.25, length: 0.5, color: 0x6366f1 },
      { indent: 0.2, length: 0.4, color: 0x475569 },
      { indent: 0.2, length: 0.7, color: 0x22d3ee },
      { indent: 0.5, length: 0.45, color: 0xeab308 },
      { indent: 0.2, length: 0.8, color: 0x6366f1 },
      { indent: 0.5, length: 0.55, color: 0x22d3ee },
      { indent: 0.5, length: 0.35, color: 0xeab308 },
      { indent: 0.2, length: 0.25, color: 0x6366f1 }
    ];

    const codeLines: { mesh: THREE.Mesh; material: THREE.MeshStandardMaterial; baseColor: number }[] = [];
    lineData.forEach((ld, idx) => {
      const lineMat = new THREE.MeshStandardMaterial({
        color: ld.color,
        emissive: ld.color,
        emissiveIntensity: ld.color === 0x475569 ? 0.05 : 0.4,
        roughness: 0.2
      });
      const codeLine = new THREE.Mesh(lineGeomBase, lineMat);
      codeLine.rotation.z = Math.PI / 2;
      codeLine.scale.set(1.0, ld.length, 1.0);
      
      const startX = -1.35 + ld.indent * 0.15 + (ld.length * 1.0) / 2;
      const posY = 0.5 - idx * 0.09;
      codeLine.position.set(startX, posY, 0.06);
      
      codeLinesGroup.add(codeLine);
      codeLines.push({ mesh: codeLine, material: lineMat, baseColor: ld.color });
    });

    // 7. 3D Active Dashboard Chart (Inside Browser Right side)
    const chartColumns: THREE.Mesh[] = [];
    const columnGeom = new THREE.BoxGeometry(0.12, 1.0, 0.05);
    const columnMatCyan = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.3,
      roughness: 0.1
    });
    const columnMatGold = new THREE.MeshStandardMaterial({
      color: 0xeab308,
      emissive: 0xeab308,
      emissiveIntensity: 0.3,
      roughness: 0.1
    });

    for (let i = 0; i < 4; i++) {
      const mat = i % 2 === 0 ? columnMatCyan : columnMatGold;
      const col = new THREE.Mesh(columnGeom, mat);
      col.position.set(0.4 + i * 0.22, -0.25, 0.06);
      col.scale.y = 0.3 + Math.random() * 0.6;
      browserGroup.add(col);
      chartColumns.push(col);
    }

    // Circular Web-Metric Gauge
    const gaugeGeom = new THREE.TorusGeometry(0.25, 0.03, 8, 32);
    const gaugeMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.3,
      roughness: 0.1
    });
    const gauge = new THREE.Mesh(gaugeGeom, gaugeMat);
    gauge.position.set(0.7, 0.35, 0.06);
    browserGroup.add(gauge);

    // Inner core sphere of gauge
    const gaugeCoreGeom = new THREE.SphereGeometry(0.08, 16, 16);
    const gaugeCoreMat = new THREE.MeshBasicMaterial({ color: 0xeab308 });
    const gaugeCore = new THREE.Mesh(gaugeCoreGeom, gaugeCoreMat);
    gaugeCore.position.set(0.7, 0.35, 0.06);
    browserGroup.add(gaugeCore);

    // 8. Glassmorphic Mobile Phone Mockup (Responsive Representation)
    const phoneGroup = new THREE.Group();
    phoneGroup.position.set(1.5, -0.7, 0.7);
    phoneGroup.rotation.set(0.1, -0.3, -0.1);
    mainGroup.add(phoneGroup);

    const phoneBaseGeom = new THREE.BoxGeometry(0.95, 1.7, 0.06);
    const phoneBaseMat = new THREE.MeshPhysicalMaterial({
      color: 0x070a13,
      metalness: 0.2,
      roughness: 0.1,
      transmission: 0.8,
      thickness: 0.15,
      transparent: true,
      opacity: 0.85
    });
    const phoneBase = new THREE.Mesh(phoneBaseGeom, phoneBaseMat);
    phoneGroup.add(phoneBase);

    // Glowing Border for Phone
    const phoneBorderGeom = new THREE.BoxGeometry(0.97, 1.72, 0.07);
    const phoneBorderMat = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });
    const phoneBorder = new THREE.Mesh(phoneBorderGeom, phoneBorderMat);
    phoneGroup.add(phoneBorder);

    // Phone UI Viewport Content
    const phoneScreenGroup = new THREE.Group();
    phoneGroup.add(phoneScreenGroup);

    const screenPanelGeom = new THREE.BoxGeometry(0.75, 0.22, 0.02);
    const phonePanels: { mesh: THREE.Mesh; material: THREE.MeshPhysicalMaterial }[] = [];
    const colorsList = [0x22d3ee, 0x6366f1, 0xeab308];

    for (let i = 0; i < 3; i++) {
      const pMat = new THREE.MeshPhysicalMaterial({
        color: colorsList[i],
        roughness: 0.2,
        metalness: 0.1,
        transmission: 0.5,
        transparent: true,
        opacity: 0.65
      });
      const panel = new THREE.Mesh(screenPanelGeom, pMat);
      panel.position.set(0, 0.35 - i * 0.35, 0.04);
      phoneScreenGroup.add(panel);
      phonePanels.push({ mesh: panel, material: pMat });
    }

    // 9. Web Stack & Backend Satellites
    // React Atom Node
    const reactGroup = new THREE.Group();
    reactGroup.position.set(2.4, 0.9, -0.2);
    mainGroup.add(reactGroup);

    const nucleusGeom = new THREE.SphereGeometry(0.12, 16, 16);
    const nucleusMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.8,
      roughness: 0.1
    });
    const nucleus = new THREE.Mesh(nucleusGeom, nucleusMat);
    reactGroup.add(nucleus);

    const ringGeom = new THREE.TorusGeometry(0.32, 0.015, 8, 48);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.4
    });

    const ring1 = new THREE.Mesh(ringGeom, ringMat);
    ring1.rotation.x = Math.PI / 2;
    reactGroup.add(ring1);

    const ring2 = new THREE.Mesh(ringGeom, ringMat);
    ring2.rotation.x = Math.PI / 2;
    ring2.rotation.y = Math.PI / 3;
    reactGroup.add(ring2);

    const ring3 = new THREE.Mesh(ringGeom, ringMat);
    ring3.rotation.x = Math.PI / 2;
    ring3.rotation.y = -Math.PI / 3;
    reactGroup.add(ring3);

    const electronGeom = new THREE.SphereGeometry(0.035, 8, 8);
    const electronMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const electron1 = new THREE.Mesh(electronGeom, electronMat);
    const electron2 = new THREE.Mesh(electronGeom, electronMat);
    const electron3 = new THREE.Mesh(electronGeom, electronMat);
    reactGroup.add(electron1);
    reactGroup.add(electron2);
    reactGroup.add(electron3);

    // Database Stack (Backend)
    const dbGroup = new THREE.Group();
    const dbPos = new THREE.Vector3(-2.4, -1.2, 0.5);
    dbGroup.position.copy(dbPos);
    mainGroup.add(dbGroup);

    const dbCylinderGeom = new THREE.CylinderGeometry(0.24, 0.24, 0.08, 16);
    const dbMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.9,
      roughness: 0.15
    });

    const ledGeom = new THREE.SphereGeometry(0.02, 8, 8);
    const leds: { mesh: THREE.Mesh; material: THREE.MeshBasicMaterial }[] = [];

    const dbWireMat = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });

    for (let i = 0; i < 3; i++) {
      const disk = new THREE.Mesh(dbCylinderGeom, dbMat);
      disk.position.y = (i - 1) * 0.16;
      dbGroup.add(disk);

      const diskWire = new THREE.Mesh(dbCylinderGeom, dbWireMat);
      diskWire.position.copy(disk.position);
      diskWire.scale.set(1.025, 1.025, 1.025);
      dbGroup.add(diskWire);

      const ledMat1 = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
      const led1 = new THREE.Mesh(ledGeom, ledMat1);
      led1.position.set(0.12, (i - 1) * 0.16, 0.18);
      dbGroup.add(led1);
      leds.push({ mesh: led1, material: ledMat1 });

      const ledMat2 = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
      const led2 = new THREE.Mesh(ledGeom, ledMat2);
      led2.position.set(-0.12, (i - 1) * 0.16, 0.18);
      dbGroup.add(led2);
      leds.push({ mesh: led2, material: ledMat2 });
    }

    // Cloud Node (Frosted Spheres)
    const cloudGroup = new THREE.Group();
    cloudGroup.position.set(-2.0, 1.2, -0.4);
    mainGroup.add(cloudGroup);

    const cloudMat = new THREE.MeshPhysicalMaterial({
      color: 0x6366f1,
      roughness: 0.2,
      metalness: 0.1,
      transmission: 0.75,
      thickness: 0.15,
      transparent: true,
      opacity: 0.8
    });

    const cloudSpheresData = [
      { r: 0.2, x: 0, y: 0, z: 0 },
      { r: 0.15, x: -0.16, y: -0.06, z: 0.05 },
      { r: 0.15, x: 0.16, y: -0.06, z: -0.05 },
      { r: 0.12, x: 0, y: 0.13, z: 0 }
    ];

    cloudSpheresData.forEach(pos => {
      const cloudSphereGeom = new THREE.SphereGeometry(pos.r, 16, 16);
      const cloudSphere = new THREE.Mesh(cloudSphereGeom, cloudMat);
      cloudSphere.position.set(pos.x, pos.y, pos.z);
      cloudGroup.add(cloudSphere);
    });

    // 3D Code Bracket Node </ >
    const bracketGroup = new THREE.Group();
    bracketGroup.position.set(2.4, -0.3, 0.1);
    mainGroup.add(bracketGroup);

    const bracketLinkMat = new THREE.MeshStandardMaterial({
      color: 0xeab308,
      metalness: 0.85,
      roughness: 0.15,
      emissive: 0xb95f00,
      emissiveIntensity: 0.3
    });
    const barGeom = new THREE.CylinderGeometry(0.02, 0.02, 0.35, 8);

    // Left Bracket <
    const leftTop = new THREE.Mesh(barGeom, bracketLinkMat);
    leftTop.position.set(-0.15, 0.1, 0);
    leftTop.rotation.z = Math.PI / 4;
    bracketGroup.add(leftTop);

    const leftBottom = new THREE.Mesh(barGeom, bracketLinkMat);
    leftBottom.position.set(-0.15, -0.1, 0);
    leftBottom.rotation.z = -Math.PI / 4;
    bracketGroup.add(leftBottom);

    // Slash /
    const slash = new THREE.Mesh(barGeom, bracketLinkMat);
    slash.position.set(0, 0, 0);
    slash.rotation.z = Math.PI / 6;
    slash.scale.y = 1.25;
    bracketGroup.add(slash);

    // Right Bracket >
    const rightTop = new THREE.Mesh(barGeom, bracketLinkMat);
    rightTop.position.set(0.15, 0.1, 0);
    rightTop.rotation.z = -Math.PI / 4;
    bracketGroup.add(rightTop);

    const rightBottom = new THREE.Mesh(barGeom, bracketLinkMat);
    rightBottom.position.set(0.15, -0.1, 0);
    rightBottom.rotation.z = Math.PI / 4;
    bracketGroup.add(rightBottom);

    // 9a. 3D Rocket Launcher (Center launching representation)
    const rocketGroup = new THREE.Group();
    rocketGroup.position.set(0, -0.1, 1.1); 
    rocketGroup.rotation.set(0.3, -0.4, -0.2); 
    mainGroup.add(rocketGroup);

    const rocketBodyGeom = new THREE.CylinderGeometry(0.08, 0.14, 0.65, 16);
    const rocketBodyMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      metalness: 0.3,
      roughness: 0.2
    });
    const rocketBody = new THREE.Mesh(rocketBodyGeom, rocketBodyMat);
    rocketGroup.add(rocketBody);

    const rocketWireMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const rocketWire = new THREE.Mesh(rocketBodyGeom, rocketWireMat);
    rocketWire.scale.set(1.025, 1.025, 1.025);
    rocketGroup.add(rocketWire);

    const rocketNoseGeom = new THREE.ConeGeometry(0.08, 0.22, 16);
    const rocketNoseMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      metalness: 0.5,
      roughness: 0.15,
      emissive: 0xef4444,
      emissiveIntensity: 0.2
    });
    const rocketNose = new THREE.Mesh(rocketNoseGeom, rocketNoseMat);
    rocketNose.position.y = 0.435;
    rocketGroup.add(rocketNose);

    const rocketNozzleGeom = new THREE.CylinderGeometry(0.08, 0.05, 0.08, 12);
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.9,
      roughness: 0.1
    });
    const rocketNozzle = new THREE.Mesh(rocketNozzleGeom, darkMetalMat);
    rocketNozzle.position.y = -0.365;
    rocketGroup.add(rocketNozzle);

    const finGeom = new THREE.BoxGeometry(0.02, 0.18, 0.14);
    const finMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      metalness: 0.8,
      roughness: 0.2,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.1
    });

    const fin1 = new THREE.Mesh(finGeom, finMat);
    fin1.position.set(0, -0.28, 0.14);
    rocketGroup.add(fin1);

    const fin2 = new THREE.Mesh(finGeom, finMat);
    fin2.position.set(0.12, -0.28, -0.07);
    fin2.rotation.y = (2 * Math.PI) / 3;
    rocketGroup.add(fin2);

    const fin3 = new THREE.Mesh(finGeom, finMat);
    fin3.position.set(-0.12, -0.28, -0.07);
    fin3.rotation.y = -(2 * Math.PI) / 3;
    rocketGroup.add(fin3);

    const flameGeom = new THREE.ConeGeometry(0.07, 0.32, 12);
    const flameMat = new THREE.MeshBasicMaterial({
      color: 0xeab308,
      transparent: true,
      opacity: 0.85
    });
    const rocketFlame = new THREE.Mesh(flameGeom, flameMat);
    rocketFlame.position.y = -0.56;
    rocketFlame.rotation.x = Math.PI; 
    rocketGroup.add(rocketFlame);


    // 9b. 3D Rotating Gear Node (Float middle-left)
    const gearMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8, // Chrome silver
      metalness: 0.9,
      roughness: 0.15,
      emissive: 0x94a3b8,
      emissiveIntensity: 0.05
    });

    const gearGroup = new THREE.Group();
    gearGroup.position.set(-1.4, -0.5, 0.8);
    mainGroup.add(gearGroup);

    const gearCoreGeom = new THREE.CylinderGeometry(0.24, 0.24, 0.08, 16);
    const gearCore = new THREE.Mesh(gearCoreGeom, gearMat);
    gearGroup.add(gearCore);

    const gearHoleGeom = new THREE.CylinderGeometry(0.09, 0.09, 0.09, 16);
    const gearHoleMat = new THREE.MeshBasicMaterial({ color: 0x070a13 });
    const gearHole = new THREE.Mesh(gearHoleGeom, gearHoleMat);
    gearGroup.add(gearHole);

    const toothGeom = new THREE.BoxGeometry(0.08, 0.08, 0.08);
    const R = 0.26;
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      const tooth = new THREE.Mesh(toothGeom, gearMat);
      tooth.position.set(Math.cos(angle) * R, 0, Math.sin(angle) * R);
      tooth.rotation.y = -angle;
      gearGroup.add(tooth);
    }

    // 9c. NEW: 3D Glowing Wireframe Network Globe (Matches sphere in reference image)
    const globeGroup = new THREE.Group();
    globeGroup.position.set(0.9, -0.4, 0.9);
    mainGroup.add(globeGroup);

    const globeGeom = new THREE.SphereGeometry(0.26, 12, 12);
    const globeWireMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });
    const globeWire = new THREE.Mesh(globeGeom, globeWireMat);
    globeGroup.add(globeWire);

    // Inner glowing core
    const globeCoreGeom = new THREE.SphereGeometry(0.1, 16, 16);
    const globeCoreMat = new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      emissive: 0x6366f1,
      emissiveIntensity: 0.8
    });
    const globeCore = new THREE.Mesh(globeCoreGeom, globeCoreMat);
    globeGroup.add(globeCore);

    // 9d. NEW: Procedural UI Floating Badges
    const badgeBackMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      transmission: 0.5,
      transparent: true,
      opacity: 0.8,
      thickness: 0.05
    });

    // JS Badge
    const jsBadgeGroup = new THREE.Group();
    jsBadgeGroup.position.set(2.0, -1.1, 0.8);
    mainGroup.add(jsBadgeGroup);

    const badgeBaseGeom = new THREE.BoxGeometry(0.3, 0.3, 0.03);
    const jsBaseMat = new THREE.MeshStandardMaterial({ color: 0xeab308 }); // Yellow JS
    const jsBase = new THREE.Mesh(badgeBaseGeom, jsBaseMat);
    jsBadgeGroup.add(jsBase);

    // Image/Photo Badge
    const imageBadgeGroup = new THREE.Group();
    imageBadgeGroup.position.set(-2.1, -0.4, 1.1);
    mainGroup.add(imageBadgeGroup);
    
    const photoBaseGeom = new THREE.BoxGeometry(0.34, 0.26, 0.03);
    const photoBase = new THREE.Mesh(photoBaseGeom, badgeBackMat);
    imageBadgeGroup.add(photoBase);

    // Photo inner circle representing mountain/sun
    const sunGeom = new THREE.SphereGeometry(0.045, 8, 8);
    const sunMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const sun = new THREE.Mesh(sunGeom, sunMat);
    sun.position.set(-0.06, 0.05, 0.025);
    imageBadgeGroup.add(sun);

    // Media Player Badge (Play Button)
    const playBadgeGroup = new THREE.Group();
    playBadgeGroup.position.set(0.6, -0.85, 1.3);
    mainGroup.add(playBadgeGroup);

    const playBase = new THREE.Mesh(badgeBaseGeom, badgeBackMat);
    playBadgeGroup.add(playBase);

    const playArrowGeom = new THREE.ConeGeometry(0.06, 0.12, 3);
    const playArrowMat = new THREE.MeshBasicMaterial({ color: 0xef4444 }); // Red play icon
    const playArrow = new THREE.Mesh(playArrowGeom, playArrowMat);
    playArrow.rotation.z = -Math.PI / 2; // point right
    playArrow.position.set(0, 0, 0.025);
    playBadgeGroup.add(playArrow);


    // 10. API Data Pipelines (Curves and Pulsing Beams)
    const browserPos = new THREE.Vector3(-0.4, 0.2, 0.2);
    const phonePos = new THREE.Vector3(1.5, -0.7, 0.7);

    // DB to Browser
    const curve1 = new THREE.QuadraticBezierCurve3(
      dbPos,
      new THREE.Vector3(-1.6, -0.3, 0.8),
      browserPos
    );

    // Browser to Phone
    const curve2 = new THREE.QuadraticBezierCurve3(
      browserPos,
      new THREE.Vector3(0.6, -0.2, 0.9),
      phonePos
    );

    const curveMat = new THREE.LineBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.2
    });

    const curveGeom1 = new THREE.BufferGeometry().setFromPoints(curve1.getPoints(30));
    const curveLine1 = new THREE.Line(curveGeom1, curveMat);
    mainGroup.add(curveLine1);

    const curveGeom2 = new THREE.BufferGeometry().setFromPoints(curve2.getPoints(30));
    const curveLine2 = new THREE.Line(curveGeom2, curveMat);
    mainGroup.add(curveLine2);

    const pulseGeom = new THREE.SphereGeometry(0.045, 8, 8);
    const pulseMatCyan = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const pulseMatGold = new THREE.MeshBasicMaterial({ color: 0xeab308 });

    const pulse1 = new THREE.Mesh(pulseGeom, pulseMatCyan);
    const pulse2 = new THREE.Mesh(pulseGeom, pulseMatGold);
    mainGroup.add(pulse1);
    mainGroup.add(pulse2);

    // 11. Interactive Local Web Network Constellation
    const nodeCount = 35;
    const nodes: {
      position: THREE.Vector3;
      origin: THREE.Vector3;
      velocity: THREE.Vector3;
      mesh: THREE.Mesh;
    }[] = [];

    const nodeGeom = new THREE.SphereGeometry(0.02, 6, 6);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.5
    });

    for (let i = 0; i < nodeCount; i++) {
      const position = new THREE.Vector3(
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 3
      );
      
      const origin = position.clone();
      
      const velocity = new THREE.Vector3(
        (Math.random() - 0.5) * 0.008,
        (Math.random() - 0.5) * 0.008,
        (Math.random() - 0.5) * 0.008
      );

      const mesh = new THREE.Mesh(nodeGeom, nodeMat);
      mesh.position.copy(position);
      mainGroup.add(mesh);

      nodes.push({ position, origin, velocity, mesh });
    }

    const maxConnections = 80;
    const connectionPositions = new Float32Array(maxConnections * 2 * 3);
    const lineBufferGeom = new THREE.BufferGeometry();
    lineBufferGeom.setAttribute('position', new THREE.BufferAttribute(connectionPositions, 3));

    const lineBufferMat = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.12
    });

    const networkLines = new THREE.LineSegments(lineBufferGeom, lineBufferMat);
    mainGroup.add(networkLines);

    // Futuristic cyber grid floor
    const gridHelper = new THREE.GridHelper(10, 20, 0x6366f1, 0x1e1b4b);
    gridHelper.position.y = -1.8;
    const gridMaterial = gridHelper.material as THREE.Material;
    gridMaterial.opacity = 0.3;
    gridMaterial.transparent = true;
    mainGroup.add(gridHelper);

    // Swirling cyber particles vortex
    const swarmCount = 800;
    const swarmGeom = new THREE.BufferGeometry();
    const swarmPositions = new Float32Array(swarmCount * 3);
    const swarmSpeeds: number[] = [];
    const swarmAngles: number[] = [];
    const swarmRadii: number[] = [];
    const swarmYCoords: number[] = [];

    for (let i = 0; i < swarmCount; i++) {
      const radius = 0.8 + Math.random() * 3.2;
      const angle = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 3.6;
      
      swarmPositions[i * 3] = Math.cos(angle) * radius;
      swarmPositions[i * 3 + 1] = y;
      swarmPositions[i * 3 + 2] = Math.sin(angle) * radius;

      swarmSpeeds.push(0.25 + Math.random() * 0.75);
      swarmAngles.push(angle);
      swarmRadii.push(radius);
      swarmYCoords.push(y);
    }

    swarmGeom.setAttribute('position', new THREE.BufferAttribute(swarmPositions, 3));
    const swarmMat = new THREE.PointsMaterial({
      color: 0x22d3ee,
      size: 0.038,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending
    });
    
    const swarmPoints = new THREE.Points(swarmGeom, swarmMat);
    mainGroup.add(swarmPoints);

    // Mouse Coordinates
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left - width / 2;
      const y = event.clientY - rect.top - height / 2;
      
      targetX = (x / width) * 2;
      targetY = (y / height) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Damping Mouse Position
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      // Animate swirling particle vortex
      const pointsPosAttr = swarmGeom.getAttribute('position') as THREE.BufferAttribute;
      const pointsArr = pointsPosAttr.array as Float32Array;
      
      for (let i = 0; i < swarmCount; i++) {
        swarmAngles[i] += 0.0035 * swarmSpeeds[i];
        pointsArr[i * 3] = Math.cos(swarmAngles[i]) * swarmRadii[i];
        pointsArr[i * 3 + 2] = Math.sin(swarmAngles[i]) * swarmRadii[i];
        pointsArr[i * 3 + 1] = swarmYCoords[i] + Math.sin(elapsedTime * 0.45 + i) * 0.05;
      }
      pointsPosAttr.needsUpdate = true;

      // 3D Parallax on the entire main workspace group
      mainGroup.rotation.y += (mouseX * 0.12 - mainGroup.rotation.y) * 0.05;
      mainGroup.rotation.x += (-mouseY * 0.08 - mainGroup.rotation.x) * 0.05;

      // Rotate point lights around central system to sweep reflections
      pointLightCyan.position.x = -3 + Math.sin(elapsedTime * 0.5) * 1.5;
      pointLightCyan.position.y = 3 + Math.cos(elapsedTime * 0.5) * 1.5;

      // Base Browser Float & Tilt
      const browserRotY = Math.sin(elapsedTime * 0.3) * 0.05 + (mouseX * 0.25);
      const browserRotX = Math.cos(elapsedTime * 0.2) * 0.03 + (mouseY * 0.15);
      browserGroup.rotation.y += (browserRotY - browserGroup.rotation.y) * 0.1;
      browserGroup.rotation.x += (browserRotX - browserGroup.rotation.x) * 0.1;
      browserGroup.position.y = 0.25 + Math.sin(elapsedTime * 0.7) * 0.07;

      // Phone Float & Tilt (opposing direction)
      const phoneRotY = -0.3 + Math.sin(elapsedTime * 0.4) * 0.04 - (mouseX * 0.15);
      const phoneRotX = 0.1 + Math.cos(elapsedTime * 0.3) * 0.02 - (mouseY * 0.1);
      phoneGroup.rotation.y += (phoneRotY - phoneGroup.rotation.y) * 0.1;
      phoneGroup.rotation.x += (phoneRotX - phoneGroup.rotation.x) * 0.1;
      phoneGroup.position.y = -0.7 + Math.cos(elapsedTime * 0.8) * 0.07;

      // Rocket Hover & Pulsing Exhaust Flame
      rocketGroup.position.y = -0.1 + Math.sin(elapsedTime * 1.3) * 0.15;
      const flamePulse = 0.85 + Math.sin(elapsedTime * 28.0) * 0.15; // Rapid flickering flame
      rocketFlame.scale.set(flamePulse, flamePulse * 1.25, flamePulse);

      // Gear rotation
      gearGroup.rotation.y = elapsedTime * 0.5;

      // Globe network rotation
      globeGroup.rotation.y = elapsedTime * 0.3;
      globeGroup.rotation.x = elapsedTime * 0.1;

      // Badges floats
      jsBadgeGroup.position.y = -1.1 + Math.sin(elapsedTime * 0.9) * 0.08;
      jsBadgeGroup.rotation.y = elapsedTime * 0.4;

      imageBadgeGroup.position.y = -0.4 + Math.cos(elapsedTime * 1.1) * 0.06;
      imageBadgeGroup.rotation.y = elapsedTime * 0.2;

      playBadgeGroup.position.y = -0.85 + Math.sin(elapsedTime * 1.4) * 0.07;
      playBadgeGroup.rotation.y = elapsedTime * 0.35;

      // Orbiting Satellites Rotation and Floats
      // React Node Orbit
      reactGroup.position.set(
        2.3 + Math.sin(elapsedTime * 0.6) * 0.15,
        0.85 + Math.cos(elapsedTime * 0.5) * 0.12,
        -0.2
      );
      reactGroup.rotation.y = elapsedTime * 0.3;
      reactGroup.rotation.x = elapsedTime * 0.15;

      // React Electrons movement along orbits
      const angle1 = elapsedTime * 2.8;
      electron1.position.set(Math.cos(angle1) * 0.32, 0, Math.sin(angle1) * 0.32);

      const angle2 = elapsedTime * 2.3 + 1.2;
      const x2 = Math.cos(angle2) * 0.32;
      const z2 = Math.sin(angle2) * 0.32;
      electron2.position.set(x2 * Math.cos(Math.PI / 3), x2 * Math.sin(Math.PI / 3), z2);

      const angle3 = elapsedTime * 3.0 + 2.4;
      const x3 = Math.cos(angle3) * 0.32;
      const z3 = Math.sin(angle3) * 0.32;
      electron3.position.set(x3 * Math.cos(-Math.PI / 3), x3 * Math.sin(-Math.PI / 3), z3);

      // DB stack slight hover & LED flashing
      dbGroup.position.y = dbPos.y + Math.sin(elapsedTime * 1.2) * 0.04;
      dbGroup.rotation.y = elapsedTime * 0.25;

      leds.forEach((led, idx) => {
        const freq = 2.5 + (idx % 3);
        const active = Math.sin(elapsedTime * freq + idx) > 0.0;
        led.material.color.setHex(active ? 0x22d3ee : 0x0f172a);
      });

      // Cloud Group float
      cloudGroup.position.set(
        -2.0 + Math.cos(elapsedTime * 0.5) * 0.12,
        1.2 + Math.sin(elapsedTime * 0.7) * 0.08,
        -0.4
      );
      cloudGroup.rotation.y = elapsedTime * 0.15;

      // Bracket tag spin
      bracketGroup.position.set(
        2.4 + Math.sin(elapsedTime * 0.8) * 0.08,
        -0.3 + Math.cos(elapsedTime * 1.0) * 0.12,
        0.1
      );
      bracketGroup.rotation.y = elapsedTime * 0.6;
      bracketGroup.rotation.x = elapsedTime * 0.2;

      // Browser dashboard columns pulsing
      chartColumns.forEach((col, idx) => {
        const scale = 0.2 + Math.sin(elapsedTime * 2.2 + idx * 1.3) * 0.12 + Math.cos(elapsedTime * 0.7 + idx) * 0.08;
        col.scale.y = scale;
        col.position.y = -0.4 + scale / 2;
      });

      // Phone screen panels slide slightly
      phonePanels.forEach((panel, idx) => {
        panel.mesh.position.x = Math.sin(elapsedTime * 1.0 + idx * 1.8) * 0.025;
      });

      // Code editor line pulsing glow
      codeLines.forEach((item) => {
        const wave = Math.sin(elapsedTime * 1.4 - item.mesh.position.y * 4.0);
        const baseIntensity = item.baseColor === 0x475569 ? 0.05 : 0.4;
        item.material.emissiveIntensity = baseIntensity + (wave > 0 ? wave * 0.25 : 0);
      });

      // API Data pipeline pulse animation
      const t1 = (elapsedTime * 0.5) % 1.0;
      pulse1.position.copy(curve1.getPointAt(t1));

      const t2 = (elapsedTime * 0.7 + 0.5) % 1.0;
      pulse2.position.copy(curve2.getPointAt(t2));

      // Network Node movement and ELASTIC spring connection recalculation
      nodes.forEach(node => {
        // Slow float of origin point
        node.origin.x += node.velocity.x * 0.1;
        node.origin.y += node.velocity.y * 0.1;
        node.origin.z += node.velocity.z * 0.1;

        // Keep origin inside boundaries
        if (Math.abs(node.origin.x) > 3) node.velocity.x *= -1;
        if (Math.abs(node.origin.y) > 2.2) node.velocity.y *= -1;
        if (Math.abs(node.origin.z) > 1.8) node.velocity.z *= -1;

        // Calculate dynamic repulsion target
        const mouse3D = new THREE.Vector3(mouseX * 2.8, -mouseY * 2.2, 1.2);
        const distToMouse = node.position.distanceTo(mouse3D);
        
        const targetPos = node.origin.clone();
        if (distToMouse < 1.5) {
          const dir = new THREE.Vector3().subVectors(node.position, mouse3D).normalize();
          // Push away proportional to distance
          const pushForce = (1.5 - distToMouse) * 0.7;
          targetPos.addScaledVector(dir, pushForce);
        }

        // Smooth spring-back damping interpolation (lerp)
        node.position.lerp(targetPos, 0.08);
        node.mesh.position.copy(node.position);
      });

      let lineCount = 0;
      const posAttr = lineBufferGeom.getAttribute('position') as THREE.BufferAttribute;
      const positionsArray = posAttr.array as Float32Array;

      for (let i = 0; i < nodeCount; i++) {
        for (let j = i + 1; j < nodeCount; j++) {
          if (lineCount >= maxConnections) break;

          const dist = nodes[i].position.distanceTo(nodes[j].position);
          if (dist < 1.0) {
            const idx = lineCount * 6;
            
            positionsArray[idx] = nodes[i].position.x;
            positionsArray[idx + 1] = nodes[i].position.y;
            positionsArray[idx + 2] = nodes[i].position.z;
            
            positionsArray[idx + 3] = nodes[j].position.x;
            positionsArray[idx + 4] = nodes[j].position.y;
            positionsArray[idx + 5] = nodes[j].position.z;
            
            lineCount++;
          }
        }
      }

      for (let i = lineCount; i < maxConnections; i++) {
        const idx = i * 6;
        positionsArray[idx] = 0;
        positionsArray[idx + 1] = 0;
        positionsArray[idx + 2] = 0;
        positionsArray[idx + 3] = 0;
        positionsArray[idx + 4] = 0;
        positionsArray[idx + 5] = 0;
      }

      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      width = w;
      height = h;

      camera.aspect = w / h;
      
      // Keep meshes fully visible by zooming out camera on narrow/portrait screens
      if (camera.aspect < 1.15) {
        camera.position.z = 7.2 * (1.15 / camera.aspect);
      } else {
        camera.position.z = 7.2;
      }

      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Cleanup
    return () => {
      animationFrameId && cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      
      // Traverse scene to dispose geometries and materials recursively
      scene.traverse((object: any) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach((mat: any) => mat.dispose());
          } else {
            object.material.dispose();
          }
        }
      });
      
      renderer.dispose();
      
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      style={{ 
        width: '100%', 
        height: '100%', 
        minHeight: '400px',
        position: 'relative', 
        cursor: 'grab' 
      }} 
    />
  );
}
