import {
    engine,
    Transform,
    MeshRenderer,
    Material,
    pointerEventsSystem,
    InputAction
  } from '@dcl/sdk/ecs'
  import { Vector3, Color4, Color3 } from '@dcl/sdk/math'
  import { movePlayerTo } from '~system/RestrictedActions'

  export function createTeleportPads() {
    const locations = [
        { name: "Lobby", pos: Vector3.create(4, 1, 4), target: Vector3.create(8, 17.5, 8), targetName: "Rooftop" },
        { name: "Rooftop", pos: Vector3.create(6, 17, 6), target: Vector3.create(8, 1.5, 8), targetName: "Lobby" }
    ]

    locations.forEach(loc => {
        const pad = engine.addEntity()
        Transform.create(pad, {
            position: loc.pos,
            scale: Vector3.create(1.5, 0.1, 1.5)
        })
        MeshRenderer.setCylinder(pad)
        Material.setPbrMaterial(pad, { albedoColor: Color4.Blue(), emissiveColor: Color3.Blue(), emissiveIntensity: 2 })

        pointerEventsSystem.onPointerDown(
            { entity: pad, opts: { button: InputAction.IA_PRIMARY, hoverText: `Teleport to ${loc.targetName}` } },
            () => {
                movePlayerTo({ newRelativePosition: loc.target })
            }
        )
    })
    console.log("Teleport Pads Created")
  }
