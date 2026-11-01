import type { Camera, PerspectiveCamera } from 'three';
let active: Camera | undefined;
export function registerView(camera: Camera) {
  active = camera;
}
export function captureView() {
  return active
    ? {
        position: active.position.toArray(),
        quaternion: active.quaternion.toArray(),
        fov: (active as PerspectiveCamera).fov,
      }
    : null;
}
export function restoreView(view: ReturnType<typeof captureView>) {
  if (!active || !view) return;
  active.position.fromArray(view.position);
  active.quaternion.fromArray(view.quaternion);
  if (view.fov) {
    (active as PerspectiveCamera).fov = view.fov;
    (active as PerspectiveCamera).updateProjectionMatrix();
  }
}
