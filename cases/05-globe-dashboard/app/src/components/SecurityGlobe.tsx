import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { AttackRoute, RiskLevel, SecurityRegion } from "../types";
import { riskLabels } from "../data/securityData";

type Props = {
  regions: SecurityRegion[];
  routes: AttackRoute[];
  selectedRegionId: string | null;
  reducedMotion: boolean;
  onSelect: (regionId: string) => void;
};

type HoverState = { region: SecurityRegion; x: number; y: number } | null;

type GeoJsonGeometry = {
  type: "Polygon" | "MultiPolygon";
  coordinates: number[][][] | number[][][][];
};

type GeoJson = {
  features: Array<{ geometry: GeoJsonGeometry }>;
};

const EARTH_RADIUS = 2.63;
const UP = new THREE.Vector3(0, 0, 1);

const riskColors: Record<RiskLevel, number> = {
  low: 0x6c91ae,
  medium: 0x89a1be,
  high: 0xd6a049,
  critical: 0xffb23c,
};

function latLonToVector3(latitude: number, longitude: number, radius = EARTH_RADIUS) {
  const lat = THREE.MathUtils.degToRad(latitude);
  const lon = THREE.MathUtils.degToRad(longitude);
  return new THREE.Vector3(
    -radius * Math.cos(lat) * Math.cos(lon),
    radius * Math.sin(lat),
    radius * Math.cos(lat) * Math.sin(lon),
  );
}

function makeGraticule() {
  const group = new THREE.Group();
  const material = new THREE.LineBasicMaterial({ color: 0x89a6ca, transparent: true, opacity: 0.16 });

  for (let latitude = -75; latitude <= 75; latitude += 15) {
    const points: THREE.Vector3[] = [];
    for (let longitude = -180; longitude <= 180; longitude += 4) {
      points.push(latLonToVector3(latitude, longitude, EARTH_RADIUS + 0.014));
    }
    group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), material.clone()));
  }

  for (let longitude = -180; longitude < 180; longitude += 15) {
    const points: THREE.Vector3[] = [];
    for (let latitude = -90; latitude <= 90; latitude += 3) {
      points.push(latLonToVector3(latitude, longitude, EARTH_RADIUS + 0.014));
    }
    group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), material.clone()));
  }
  material.dispose();
  return group;
}

function makeCoastlines(data: GeoJson) {
  const group = new THREE.Group();
  const material = new THREE.LineBasicMaterial({ color: 0xb7cae2, transparent: true, opacity: 0.34 });

  const addRing = (ring: number[][]) => {
    const points = ring.map(([longitude, latitude]) => latLonToVector3(latitude, longitude, EARTH_RADIUS + 0.025));
    if (points.length > 1) group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), material.clone()));
  };

  data.features.forEach(({ geometry }) => {
    if (geometry.type === "Polygon") {
      (geometry.coordinates as number[][][]).forEach(addRing);
    } else {
      (geometry.coordinates as number[][][][]).forEach((polygon) => polygon.forEach(addRing));
    }
  });
  material.dispose();
  return group;
}

function disposeGroup(root: THREE.Object3D) {
  root.traverse((object) => {
    const mesh = object as THREE.Mesh;
    mesh.geometry?.dispose();
    const material = mesh.material;
    if (Array.isArray(material)) material.forEach((item) => item.dispose());
    else material?.dispose();
  });
}

export function SecurityGlobe({ regions, routes, selectedRegionId, reducedMotion, onSelect }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onSelectRef = useRef(onSelect);
  const [hovered, setHovered] = useState<HoverState>(null);
  onSelectRef.current = onSelect;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(41, 1, 0.1, 100);
    camera.position.set(0.35, 0.74, 6.72);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(1);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.setAttribute("aria-label", "可拖拽、缩放并选择安全区域的三维地球");
    renderer.domElement.setAttribute("role", "img");
    renderer.domElement.dataset.testid = "security-globe-canvas";
    container.prepend(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !reducedMotion;
    controls.dampingFactor = 0.055;
    controls.enablePan = false;
    controls.minDistance = 5.15;
    controls.maxDistance = 8.35;
    controls.rotateSpeed = 0.52;
    controls.zoomSpeed = 0.68;
    controls.autoRotate = !reducedMotion;
    controls.autoRotateSpeed = 0.34;

    scene.add(new THREE.AmbientLight(0x8096b5, 1.15));
    const keyLight = new THREE.DirectionalLight(0xc2d4ec, 1.55);
    keyLight.position.set(4, 3, 6);
    scene.add(keyLight);
    const warmLight = new THREE.PointLight(0xd99d42, 1.25, 14);
    warmLight.position.set(-3, 0.5, 5);
    scene.add(warmLight);

    const globe = new THREE.Group();
    globe.rotation.z = THREE.MathUtils.degToRad(-4);
    scene.add(globe);

    const texture = new THREE.TextureLoader().load("/assets/earth-blue-marble-2048.jpg");
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    const earthMaterial = new THREE.MeshPhongMaterial({
      map: texture,
      color: 0x8296b5,
      emissive: 0x122a47,
      emissiveIntensity: 0.3,
      shininess: 14,
      specular: 0x6f8caf,
      transparent: true,
      opacity: 0.9,
    });
    earthMaterial.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <map_fragment>",
        `#include <map_fragment>
        float securityLuma = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
        vec3 securityBlue = vec3(securityLuma * 0.64, securityLuma * 0.78, securityLuma * 1.05);
        diffuseColor.rgb = mix(diffuseColor.rgb, securityBlue, 0.78);`,
      );
    };
    const earth = new THREE.Mesh(new THREE.SphereGeometry(EARTH_RADIUS, 72, 72), earthMaterial);
    globe.add(earth);
    globe.add(makeGraticule());

    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(EARTH_RADIUS * 1.045, 64, 64),
      new THREE.MeshBasicMaterial({ color: 0x79aee7, transparent: true, opacity: 0.085, side: THREE.BackSide }),
    );
    globe.add(atmosphere);

    const selectedRegion = regions.find((region) => region.id === selectedRegionId);
    if (selectedRegion) {
      const selectedPosition = latLonToVector3(selectedRegion.latitude, selectedRegion.longitude);
      const direction = selectedPosition.clone().normalize();
      camera.position.copy(direction.multiplyScalar(6.15).add(new THREE.Vector3(0, 0.22, 0)));
      controls.target.set(0, 0, 0);
      controls.autoRotate = false;
    }

    const interactiveNodes: THREE.Mesh[] = [];
    const pulseRings: Array<{ mesh: THREE.Mesh; phase: number; material: THREE.MeshBasicMaterial }> = [];
    const nodeGroup = new THREE.Group();
    globe.add(nodeGroup);

    regions.forEach((region, index) => {
      const selected = region.id === selectedRegionId;
      const position = latLonToVector3(region.latitude, region.longitude, EARTH_RADIUS + 0.06);
      const normal = position.clone().normalize();
      const color = selected ? 0xffbd54 : riskColors[region.riskLevel];
      const anchor = new THREE.Object3D();
      anchor.position.copy(position);
      anchor.quaternion.setFromUnitVectors(UP, normal);

      const coreMaterial = new THREE.MeshBasicMaterial({ color });
      const core = new THREE.Mesh(new THREE.SphereGeometry(selected ? 0.08 : 0.058, 18, 18), coreMaterial);
      core.userData.regionId = region.id;
      core.userData.region = region;
      anchor.add(core);
      interactiveNodes.push(core);

      const haloMaterial = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: selected ? 0.9 : 0.62, side: THREE.DoubleSide });
      const halo = new THREE.Mesh(new THREE.RingGeometry(0.095, 0.14, 36), haloMaterial);
      halo.position.z = -0.018;
      anchor.add(halo);

      const pulseMaterial = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.42, side: THREE.DoubleSide });
      const pulse = new THREE.Mesh(new THREE.RingGeometry(0.15, 0.17, 40), pulseMaterial);
      pulse.position.z = -0.025;
      anchor.add(pulse);
      pulseRings.push({ mesh: pulse, phase: index / Math.max(1, regions.length), material: pulseMaterial });
      nodeGroup.add(anchor);
    });

    const regionById = new Map(regions.map((region) => [region.id, region]));
    const movingPackets: Array<{ mesh: THREE.Mesh; curve: THREE.QuadraticBezierCurve3; phase: number }> = [];
    routes.slice(0, reducedMotion ? 4 : 8).forEach((route, index) => {
      const source = regionById.get(route.sourceRegionId);
      const target = regionById.get(route.targetRegionId);
      if (!source || !target) return;
      const start = latLonToVector3(source.latitude, source.longitude, EARTH_RADIUS + 0.06);
      const end = latLonToVector3(target.latitude, target.longitude, EARTH_RADIUS + 0.06);
      const arcHeight = EARTH_RADIUS + 0.62 + Math.min(route.eventCount / 350, 0.54);
      const midpoint = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(arcHeight);
      const curve = new THREE.QuadraticBezierCurve3(start, midpoint, end);
      const geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(72));
      const material = new THREE.LineBasicMaterial({
        color: route.riskLevel === "critical" ? 0xffb13b : 0xc58a34,
        transparent: true,
        opacity: route.riskLevel === "low" ? 0.28 : 0.62,
      });
      globe.add(new THREE.Line(geometry, material));

      const packet = new THREE.Mesh(
        new THREE.SphereGeometry(0.035, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xffcc68 }),
      );
      globe.add(packet);
      movingPackets.push({ mesh: packet, curve, phase: index / Math.max(1, routes.length) });
    });

    const abortController = new AbortController();
    fetch("/data/ne_110m_land.geojson", { signal: abortController.signal })
      .then((response) => response.json() as Promise<GeoJson>)
      .then((data) => {
        if (!abortController.signal.aborted) globe.add(makeCoastlines(data));
      })
      .catch((error: unknown) => {
        if ((error as Error).name !== "AbortError") console.error("GeoJSON load failed", error);
      });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerStart = { x: 0, y: 0 };
    let resumeTimer: number | undefined;

    const pickNode = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      return raycaster.intersectObjects(interactiveNodes, false)[0]?.object as THREE.Mesh | undefined;
    };

    const handlePointerMove = (event: PointerEvent) => {
      const hit = pickNode(event);
      renderer.domElement.style.cursor = hit ? "pointer" : "grab";
      if (!hit) {
        setHovered(null);
        return;
      }
      const rect = container.getBoundingClientRect();
      setHovered({
        region: hit.userData.region as SecurityRegion,
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      });
    };

    const handlePointerDown = (event: PointerEvent) => {
      pointerStart = { x: event.clientX, y: event.clientY };
      controls.autoRotate = false;
      window.clearTimeout(resumeTimer);
    };

    const handlePointerUp = (event: PointerEvent) => {
      const moved = Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y);
      if (moved < 5) {
        const hit = pickNode(event);
        const regionId = hit?.userData.regionId as string | undefined;
        if (regionId) onSelectRef.current(regionId);
      }
      if (!reducedMotion && !selectedRegionId) {
        resumeTimer = window.setTimeout(() => {
          controls.autoRotate = true;
        }, 4200);
      }
    };

    const handlePointerLeave = () => setHovered(null);

    renderer.domElement.addEventListener("pointermove", handlePointerMove);
    renderer.domElement.addEventListener("pointerdown", handlePointerDown);
    renderer.domElement.addEventListener("pointerup", handlePointerUp);
    renderer.domElement.addEventListener("pointerleave", handlePointerLeave);

    const resize = () => {
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    let animationFrame = 0;
    const animationStartedAt = Date.now();
    const animate = () => {
      const elapsed = (Date.now() - animationStartedAt) / 1000;
      controls.update();
      if (!reducedMotion) {
        pulseRings.forEach(({ mesh, material, phase }) => {
          const cycle = (elapsed * 0.58 + phase) % 1;
          const scale = 1 + cycle * 1.55;
          mesh.scale.setScalar(scale);
          material.opacity = (1 - cycle) * 0.33;
        });
        movingPackets.forEach(({ mesh, curve, phase }, index) => {
          const point = curve.getPoint((elapsed * (0.08 + index * 0.003) + phase) % 1);
          mesh.position.copy(point);
        });
      } else {
        pulseRings.forEach(({ mesh, material }) => {
          mesh.scale.setScalar(1.32);
          material.opacity = 0.22;
        });
        movingPackets.forEach(({ mesh, curve }) => mesh.position.copy(curve.getPoint(0.68)));
      }
      renderer.render(scene, camera);
      animationFrame = window.requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.clearTimeout(resumeTimer);
      abortController.abort();
      observer.disconnect();
      renderer.domElement.removeEventListener("pointermove", handlePointerMove);
      renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
      renderer.domElement.removeEventListener("pointerup", handlePointerUp);
      renderer.domElement.removeEventListener("pointerleave", handlePointerLeave);
      controls.dispose();
      disposeGroup(scene);
      texture.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [regions, routes, selectedRegionId, reducedMotion]);

  return (
    <div className="globe-wrap" ref={containerRef}>
      {hovered && (
        <div className="globe-tooltip" style={{ left: hovered.x, top: hovered.y }} data-testid="globe-tooltip">
          <strong>{hovered.region.name}</strong>
          <span>{riskLabels[hovered.region.riskLevel]} · {hovered.region.blockedAttacks} 次拦截</span>
          <span>{hovered.region.endpoints} 台终端 · 更新 {hovered.region.updatedAt}</span>
        </div>
      )}
      <div className="sr-only" aria-label="安全区域快捷选择">
        {regions.map((region) => (
          <button key={region.id} type="button" onClick={() => onSelect(region.id)}>
            选择{region.name}
          </button>
        ))}
      </div>
    </div>
  );
}
