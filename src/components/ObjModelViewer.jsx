import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";

function ObjModelViewer({ src, className = "" }) {
  const hostRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    setIsLoading(true);
    setHasError(false);

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.01, 5000);
    camera.position.set(0, 1.2, 6);

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = false;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.55;
    controls.enablePan = false;
    controls.minDistance = 0.8;
    controls.maxDistance = 24;

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.8);
    keyLight.position.set(4, 7, 5);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 1.35);
    fillLight.position.set(-5, 2.5, 3);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 0.95);
    rimLight.position.set(1, 3, -5);
    scene.add(rimLight);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x4a4a4a, 2.15));

    const loader = new OBJLoader();
    let model;

    const resize = () => {
      const width = host.clientWidth || 800;
      const height = host.clientHeight || 520;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    loader.load(
      src,
      (object) => {
        model = object;
        const whiteMaterial = new THREE.MeshStandardMaterial({
          color: 0xf5f2eb,
          roughness: 0.5,
          metalness: 0.02,
        });
        const eyeMaterial = new THREE.MeshStandardMaterial({
          color: 0x161616,
          roughness: 0.38,
          metalness: 0.02,
        });
        const eyeMaterialNames = new Set(["Material.003", "lambert1", "lambert1_1"]);
        const getDisplayMaterial = (sourceMaterial) => {
          const materialName = sourceMaterial?.name || "";
          return eyeMaterialNames.has(materialName) ? eyeMaterial.clone() : whiteMaterial.clone();
        };

        object.traverse((child) => {
          if (child.isMesh) {
            child.material = Array.isArray(child.material)
              ? child.material.map(getDisplayMaterial)
              : getDisplayMaterial(child.material);
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });

        const sourceBox = new THREE.Box3().setFromObject(object);
        const sourceSize = new THREE.Vector3();
        const sourceCenter = new THREE.Vector3();
        sourceBox.getSize(sourceSize);
        sourceBox.getCenter(sourceCenter);

        object.position.sub(sourceCenter);
        const maxAxis = Math.max(sourceSize.x, sourceSize.y, sourceSize.z) || 1;
        object.scale.setScalar(3.65 / maxAxis);

        const scaledBox = new THREE.Box3().setFromObject(object);
        object.position.y -= scaledBox.min.y + 1.52;
        object.rotation.y = -0.52;

        scene.add(object);

        const finalBox = new THREE.Box3().setFromObject(object);
        const finalSize = new THREE.Vector3();
        const finalCenter = new THREE.Vector3();
        finalBox.getSize(finalSize);
        finalBox.getCenter(finalCenter);

        const fitSize = Math.max(finalSize.x, finalSize.y, finalSize.z);
        const fitDistance = fitSize / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));

        controls.target.copy(finalCenter);
        controls.target.y += finalSize.y * 0.04;
        camera.position.set(
          finalCenter.x + fitDistance * 0.18,
          finalCenter.y + fitSize * 0.16,
          finalCenter.z + fitDistance * 1.45,
        );
        camera.near = Math.max(fitDistance / 100, 0.01);
        camera.far = fitDistance * 100;
        camera.updateProjectionMatrix();
        controls.minDistance = fitDistance * 0.45;
        controls.maxDistance = fitDistance * 3.2;
        controls.update();
        setIsLoading(false);
      },
      undefined,
      () => {
        setHasError(true);
        setIsLoading(false);
      },
    );

    let frameId = 0;
    let isVisible = true;
    let isPageVisible = !document.hidden;

    const tick = () => {
      frameId = 0;
      if (!isVisible || !isPageVisible) return;

      controls.update();
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!frameId && isVisible && isPageVisible) {
        frameId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: "160px" },
    );
    visibilityObserver.observe(host);

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    startLoop();

    return () => {
      stopLoop();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      controls.dispose();
      if (model) {
        model.traverse((child) => {
          if (child.isMesh) {
            child.geometry?.dispose();
            if (Array.isArray(child.material)) {
              child.material.forEach((material) => material.dispose());
            } else {
              child.material?.dispose();
            }
          }
        });
      }
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [src]);

  return (
    <div className={`obj-model-viewer ${className}`} ref={hostRef}>
      {isLoading && <div className="obj-model-state">白模加载中</div>}
      {hasError && <div className="obj-model-state">模型加载失败</div>}
    </div>
  );
}

export default ObjModelViewer;
