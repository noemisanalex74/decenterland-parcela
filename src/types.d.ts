declare module '~system/RestrictedActions' {
  export type Vector3 = { x: number; y: number; z: number }
  export function movePlayerTo(args: { newRelativePosition?: Vector3; cameraTarget?: Vector3 }): Promise<void>
}
