/* Déclarations minimales pour assets/three.min.js (chargé en script global). */
interface THREE_Vector2 {
  set(x: number, y: number): this;
}
interface THREE_Vector3 {
  set(x: number, y: number, z: number): this;
}
interface THREE_Vector4 {
  set(x: number, y: number, z: number, w: number): this;
}
interface THREE_Uniform<T> {
  value: T;
}
interface THREE_Scene {
  add(object: THREE_Mesh): void;
}
interface THREE_Camera {}
interface THREE_Mesh {
  frustumCulled: boolean;
}
interface THREE_WebGLRenderer {
  setSize(width: number, height: number, updateStyle?: boolean): void;
  render(scene: THREE_Scene, camera: THREE_Camera): void;
}
interface THREE_ShaderMaterialOptions {
  depthTest: boolean;
  depthWrite: boolean;
  uniforms: Record<string, THREE_Uniform<unknown>>;
  vertexShader: string;
  fragmentShader: string;
}
interface THREE_Namespace {
  Scene: new () => THREE_Scene;
  OrthographicCamera: new (left: number, right: number, top: number, bottom: number, near: number, far: number) => THREE_Camera;
  Vector4: new () => THREE_Vector4;
  Vector3: new () => THREE_Vector3;
  Vector2: new () => THREE_Vector2;
  ShaderMaterial: new (options: THREE_ShaderMaterialOptions) => unknown;
  Mesh: new (geometry: unknown, material: unknown) => THREE_Mesh;
  PlaneGeometry: new (width: number, height: number) => unknown;
  WebGLRenderer: new (options: { canvas: HTMLCanvasElement; alpha: boolean; antialias: boolean; powerPreference?: string }) => THREE_WebGLRenderer;
}
interface Window {
  THREE?: THREE_Namespace;
}
