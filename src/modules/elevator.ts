import {
  engine,
  Transform,
  MeshRenderer,
  Material,
  AudioSource,
  pointerEventsSystem,
  InputAction,
  Entity,
  Tween,
  EasingFunction
} from '@dcl/sdk/ecs'
import { Vector3 } from '@dcl/sdk/math'
import * as utils from '@dcl-sdk/utils'
import { aluminumMaterial } from './materials'

const FLOORS = [
  { height: 1, name: "PB" },
  { height: 5, name: "Piso 1" },
  { height: 9, name: "Piso 2" },
  { height: 13, name: "Piso 3" },
  { height: 17, name: "Azotea" }
]

export function createFunctionalElevator() {
  // Elevator Car
  const elevator = engine.addEntity()
  Transform.create(elevator, {
    position: Vector3.create(13, 1, 8),
    scale: Vector3.create(2, 0.2, 2) // Floor of the elevator
  })
  MeshRenderer.setBox(elevator)
  Material.setPbrMaterial(elevator, aluminumMaterial)

  // Elevator Walls (Visuals)
  const wall1 = engine.addEntity()
  Transform.create(wall1, { position: Vector3.create(0, 1.5, 0.95), scale: Vector3.create(1, 3, 0.1), parent: elevator })
  MeshRenderer.setBox(wall1)
  Material.setPbrMaterial(wall1, aluminumMaterial)

  const wall2 = engine.addEntity()
  Transform.create(wall2, { position: Vector3.create(0, 1.5, -0.95), scale: Vector3.create(1, 3, 0.1), parent: elevator })
  MeshRenderer.setBox(wall2)
  Material.setPbrMaterial(wall2, aluminumMaterial)

  const wall3 = engine.addEntity()
  Transform.create(wall3, { position: Vector3.create(0.95, 1.5, 0), scale: Vector3.create(0.1, 3, 2), parent: elevator })
  MeshRenderer.setBox(wall3)
  Material.setPbrMaterial(wall3, aluminumMaterial)

  // Logic state
  let currentFloorIndex = 0
  let isMoving = false

  // Buttons inside the elevator
  FLOORS.forEach((floor, index) => {
    const button = engine.addEntity()
    Transform.create(button, {
      position: Vector3.create(-0.9, 1 + (index * 0.3), -0.8),
      scale: Vector3.create(0.1, 0.2, 0.2),
      parent: elevator
    })
    MeshRenderer.setBox(button)
    Material.setPbrMaterial(button, { albedoColor: { r: 0, g: 1, b: 0, a: 1 } })

    pointerEventsSystem.onPointerDown(
      { entity: button, opts: { button: InputAction.IA_PRIMARY, hoverText: `Ir a ${floor.name}` } },
      () => {
        if (isMoving || currentFloorIndex === index) return

        const targetHeight = floor.height
        const currentHeight = Transform.get(elevator).position.y
        const distance = Math.abs(targetHeight - currentHeight)
        const duration = distance * 500 // ms per unit

        isMoving = true
        console.log(`Elevator moving to ${floor.name}`)

        // Audio
        AudioSource.createOrReplace(elevator, {
            audioClipUrl: 'sounds/elevator-move.wav',
            playing: true,
            loop: true
        })

        utils.tweens.startTranslation(
            elevator,
            Transform.get(elevator).position,
            Vector3.create(13, targetHeight, 8),
            duration / 1000,
            utils.InterpolationType.EASEINQUAD,
            () => {
                isMoving = false
                currentFloorIndex = index
                AudioSource.getMutable(elevator).playing = false
                console.log("Elevator arrived")

                // Ding sound
                // AudioSource.playSound(elevator, 'sounds/ding.wav')
            }
        )
      }
    )
  })

  console.log("Functional Elevator Created")
}
