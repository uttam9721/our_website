import { useEffect, useRef } from "react";
import * as THREE from "three";

const ThreeScene = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 400;
    const height = mount.clientHeight || 400;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 14);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Lighting
    const neonLight = new THREE.PointLight(0xff6b6b, 2.5, 60);
    neonLight.position.set(8, 8, 10);
    scene.add(neonLight);

    const ambientLight = new THREE.AmbientLight(0x151a17, 1.5);
    scene.add(ambientLight);

    // Inner Octahedron Core
    const innerGeo = new THREE.OctahedronGeometry(1.8, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xff6b6b,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    scene.add(innerMesh);

    // Outer Icosahedron Shell
    const coreGeo = new THREE.IcosahedronGeometry(3.2, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x151a17,
      emissive: 0x090b0a,
      roughness: 0.35,
      metalness: 0.7,
      transparent: true,
      opacity: 0.85,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    scene.add(coreMesh);

    const wireGeo = new THREE.WireframeGeometry(coreGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xff6b6b,
      transparent: true,
      opacity: 0.5,
    });
    const wireframe = new THREE.LineSegments(wireGeo, wireMat);
    wireframe.scale.setScalar(1.03);
    scene.add(wireframe);

    // Dual Counter-Rotating Orbital Rings
    const ringGeo1 = new THREE.TorusGeometry(4.5, 0.035, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xff6b6b,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = Math.PI / 6;
    scene.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(5.2, 0.02, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xff6b6b,
      transparent: true,
      opacity: 0.25,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI / 3;
    ring2.rotation.y = -Math.PI / 5;
    scene.add(ring2);

    // Orbiting Satellite Nodes
    const satGeo = new THREE.SphereGeometry(0.14, 16, 16);
    const satMat = new THREE.MeshBasicMaterial({ color: 0xff6b6b });
    const sat1 = new THREE.Mesh(satGeo, satMat);
    const sat2 = new THREE.Mesh(satGeo, satMat);
    ring1.add(sat1);
    ring2.add(sat2);
    sat1.position.set(4.5, 0, 0);
    sat2.position.set(-5.2, 0, 0);

    // Floating Particle Field
    const particlesGeo = new THREE.BufferGeometry();
    const count = 280;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 26;
    }
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: 0xff6b6b,
      size: 0.08,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Smooth Mouse Parallax
    let targetX = 0;
    let targetY = 0;
    const handleMouseMove = (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 1.2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 1.2;
    };
    window.addEventListener("mousemove", handleMouseMove);

    let animationId = null;
    const animate = () => {
      innerMesh.rotation.y -= 0.006;
      innerMesh.rotation.x -= 0.004;

      coreMesh.rotation.y += 0.003;
      coreMesh.rotation.x += 0.0015;

      wireframe.rotation.y += 0.003 + (targetX - wireframe.rotation.y) * 0.02;
      wireframe.rotation.x += 0.0015 + (targetY - wireframe.rotation.x) * 0.02;

      ring1.rotation.z += 0.006;
      ring2.rotation.z -= 0.0045;
      particles.rotation.y -= 0.0008;

      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || 400;
      const h = mount.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (animationId) cancelAnimationFrame(animationId);
      renderer.dispose();
      innerGeo.dispose();
      coreGeo.dispose();
      wireGeo.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      satGeo.dispose();
      particlesGeo.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full pointer-events-none" />;
};

export default ThreeScene;
