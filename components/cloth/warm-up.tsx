// Third-Party - 3D
import {
  ACESFilmicToneMapping,
  BufferAttribute,
  BufferGeometry,
  LineBasicMaterial,
  LineSegments,
  OrthographicCamera,
  Points,
  PointsMaterial,
  Scene,
  WebGLRenderer,
} from "three";

/**
 * Gets the graphics card ready for the cloth ahead of time, by drawing an invisible one.
 *
 * The first frame has to power up the discrete card in computers that have two of them,
 * and to compile the shaders. Altogether it can take more than a second, during which the
 * browser is not able to paint anything. Hence, call it when nothing moves on the screen.
 *
 * The cloth reuses what gets compiled here only if it's drawn in the same way, so the
 * renderer matches the one that `Canvas` creates and the materials the ones in `Simulation`.
 */
export function warmUpCloth() {
  const renderer = new WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.toneMapping = ACESFilmicToneMapping;

  const geometry = new BufferGeometry();
  geometry.setAttribute(
    "position",
    new BufferAttribute(new Float32Array(6), 3),
  );

  const scene = new Scene();
  scene.add(
    new LineSegments(geometry, new LineBasicMaterial()),
    new Points(geometry, new PointsMaterial({ sizeAttenuation: false })),
  );

  renderer.render(scene, new OrthographicCamera(-1, 1, 1, -1, -1, 1));

  // Keeps the card powered up until the cloth has its own renderer.
  setTimeout(() => {
    renderer.dispose();
    renderer.forceContextLoss();
  }, 5000);
}
