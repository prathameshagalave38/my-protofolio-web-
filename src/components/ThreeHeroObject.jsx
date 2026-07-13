import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Premium, ultra-lightweight Three.js interactive 3D particle constellation.
 * Designed to float in the Right Column background of the Hero section.
 * Smoothly responds to mouse coordinates and is fully optimized with garbage collection on unmount.
 */
export default function ThreeHeroObject() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 15;

    // 3. Renderer setup with anti-aliasing and alpha channel
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 4. Create premium wireframe constellation sphere
    const sphereRadius = 4.5;
    const sphereGeometry = new THREE.IcosahedronGeometry(sphereRadius, 2);
    
    // Point cloud material
    const pointsMaterial = new THREE.PointsMaterial({
      color: 0x38bdf8, // Sky-400
      size: 0.12,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    
    const points = new THREE.Points(sphereGeometry, pointsMaterial);
    scene.add(points);

    // Inner glowing sphere (low opacity)
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x0284c7, // Sky-600
      wireframe: true,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending,
    });
    const wireframe = new THREE.Mesh(sphereGeometry, wireframeMaterial);
    scene.add(wireframe);

    // 5. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // 6. Interaction parameters
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      
      // Normalized coordinates
      mouseX = (x / rect.width) * 2;
      mouseY = -(y / rect.height) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 7. Responsive scaling via ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width: newWidth, height: newHeight } = entry.contentRect;
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
      }
    });
    resizeObserver.observe(container);

    // 8. Animation loop
    let animationFrameId;
    
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Smooth mouse follow interpolation (easing)
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      // Rotate slowly over time
      points.rotation.y += 0.0015;
      points.rotation.x += 0.0008;
      wireframe.rotation.y += 0.0015;
      wireframe.rotation.x += 0.0008;

      // Add mouse alignment offsets
      points.rotation.y += targetX * 0.01;
      points.rotation.x += targetY * 0.01;
      wireframe.rotation.y += targetX * 0.01;
      wireframe.rotation.x += targetY * 0.01;

      // Render the frame
      renderer.render(scene, camera);
    };

    animate();

    // 9. Cleanup and disposal on unmount
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
      
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      
      // Dispose resources
      sphereGeometry.dispose();
      pointsMaterial.dispose();
      wireframeMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      id="three-canvas-container"
      className="absolute inset-0 w-full h-full pointer-events-none z-0 select-none opacity-50 dark:opacity-70 transition-opacity duration-500" 
      aria-hidden="true"
    />
  );
}
