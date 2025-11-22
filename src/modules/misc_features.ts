import {
    engine,
    Transform,
    MeshRenderer,
    Material,
    AudioSource,
    CameraModeArea,
    CameraType,
    pointerEventsSystem,
    InputAction
  } from '@dcl/sdk/ecs'
  import { Vector3, Color4 } from '@dcl/sdk/math'
  import * as utils from '@dcl-sdk/utils'

  export function createDiscoFloor() {
      const tilesX = 4
      const tilesZ = 4
      const startPos = Vector3.create(12, 17.1, 12)

      for(let x=0; x<tilesX; x++){
          for(let z=0; z<tilesZ; z++){
              const tile = engine.addEntity()
              Transform.create(tile, {
                  position: Vector3.create(startPos.x + x, startPos.y, startPos.z + z),
                  scale: Vector3.create(0.9, 0.05, 0.9)
              })
              MeshRenderer.setBox(tile)

              // Random initial color
              const randomColor = () => Color4.create(Math.random(), Math.random(), Math.random(), 1)
              Material.setPbrMaterial(tile, { albedoColor: randomColor(), emissiveColor: {r:Math.random(), g:Math.random(), b:Math.random()}, emissiveIntensity: 1 })

              // Change color loop
              utils.timers.setInterval(() => {
                 Material.setPbrMaterial(tile, { albedoColor: randomColor(), emissiveColor: {r:Math.random(), g:Math.random(), b:Math.random()}, emissiveIntensity: 1 })
              }, 500 + Math.random() * 500)
          }
      }
  }

  export function createViewfinder() {
      const viewer = engine.addEntity()
      Transform.create(viewer, {
          position: Vector3.create(8, 17.5, 0.5),
          scale: Vector3.create(0.5, 1.5, 0.5)
      })
      MeshRenderer.setBox(viewer) // Placeholder model
      Material.setPbrMaterial(viewer, { albedoColor: Color4.Gray() })

      pointerEventsSystem.onPointerDown(
        { entity: viewer, opts: { button: InputAction.IA_PRIMARY, hoverText: 'Look at view' } },
        () => {
             // In SDK7, we can force camera mode or position?
             // CameraModeArea works for zones.
             // Forcing camera view is restricted.
             // We can just display a message or teleport player to a specific "viewing spot".
             console.log("Enjoy the view!")
        }
      )
  }

  export function createWelcomeExperience() {
      const triggerBox = engine.addEntity()
      Transform.create(triggerBox, { position: Vector3.create(8, 1, 2) })

      utils.triggers.addTrigger(
          triggerBox,
          utils.NO_LAYERS,
          utils.LAYER_1,
          [{ type: 'box', scale: Vector3.create(4, 3, 4) }],
          () => {
              // On Enter
               console.log("Welcome to AGP HQ!")
               // Play chime
               const sound = engine.addEntity()
               Transform.create(sound, { position: Vector3.create(8, 2, 2) })
               AudioSource.create(sound, { audioClipUrl: 'sounds/ding.wav', playing: true, volume: 0.5 }) // assuming ding.wav exists or similar
          }
      )
  }
