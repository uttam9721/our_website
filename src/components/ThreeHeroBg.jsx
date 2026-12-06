import { useEffect, useRef } from "react";
import * as THREE from "three";

const ThreeHeroBg = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || window.innerWidth;
    const height = mount.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.set(0, 6, 18);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // 3D Neon Particle Wave Grid
    const cols = 42;
    const rows = 26;
    const sep = 1.25;
    const count = cols * rows;
    const positions = new Float32Array(count * 3);

    let i = 0;
    for (let x = 0; x < cols; x++) {
      for (let z = 0; z < rows; z++) {
        positions[i] = (x - cols / 2) * sep;
        positions[i + 1] = 0;
        positions[i + 2] = (z - rows / 2) * sep;
        i += 3;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xff6b6b,
      size: 0.085,
      transparent: true,
      opacity: 0.42,
    });

    const wavePoints = new THREE.Points(geometry, material);
    wavePoints.position.y = -3.5;
    scene.add(wavePoints);

    let mouseX = 0;
    let mouseY = 0;
    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 1.2;
    };
    window.addEventListener("mousemove", onMouseMove);

    let time = 0;
    let animationId = null;

    const animate = () => {
      time += 0.025;
      const posAttr = geometry.attributes.position;
      let idx = 0;
      for (let x = 0; x < cols; x++) {
        for (let z = 0; z < rows; z++) {
          const y =
            Math.sin((x + time) * 0.35) * 0.65 +
            Math.cos((z + time) * 0.35) * 0.65;
          posAttr.setY(idx, y);
          idx++;
        }
      }
      posAttr.needsUpdate = true;

      camera.position.x += (mouseX * 1.8 - camera.position.x) * 0.03;
      camera.position.y += (6 - mouseY * 1.2 - camera.position.y) * 0.03;
      camera.lookAt(0, -1, 0);

      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", handleResize);
      if (animationId) cancelAnimationFrame(animationId);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full pointer-events-none" />;
};

export default ThreeHeroBg;
