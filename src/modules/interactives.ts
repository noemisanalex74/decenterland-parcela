import {
  engine,
  Transform,
  MeshRenderer,
  Material,
  AudioSource,
  pointerEventsSystem,
  InputAction,
  Entity,
  Schemas
} from '@dcl/sdk/ecs'
import { Vector3, Quaternion, Color4 } from '@dcl/sdk/math'
import * as utils from '@dcl-sdk/utils'
import { aluminumMaterial } from './materials'
// import * as ui from '@dcl/sdk/ui' // FIX: Import ui from @dcl/sdk/ui

const floors = [
  { name: "Planta Baja (Recepción)", height: 1 },
  { name: "Piso 1 (Oficinas)", height: 5 },
  { name: "Piso 2 (Oficinas)", height: 9 },
  { name: "Piso 3 (Galería/Snack)", height: 13 },
  { name: "Azotea (Drone)", height: 17 }
]

function moveElevator(elevator: Entity, targetHeight: number) {
  const currentPos = Transform.get(elevator).position

  AudioSource.createOrReplace(elevator, {
    audioClipUrl: 'sounds/elevator-move.wav', // FIX: audioClipUrl
    playing: true,
    loop: false,
    volume: 0.5
  })

  utils.tweens.startTranslation(
    elevator,
    currentPos,
    Vector3.create(currentPos.x, targetHeight, currentPos.z),
    2,
    utils.InterpolationType.EASEOUTQUAD, // FIX: EASEOUTQUAD
    () => {
      AudioSource.getMutable(elevator).playing = false
      console.log(`Ascensor llegó al piso con altura: ${targetHeight}`)
    }
  )
}

/*
// Removed UI based elevator logic
function showElevatorUI(elevator: Entity) {
  // ... logic ...
}
*/

export function createReceptionist() {
  // Old implementation - kept for safety but not used if scene.ts calls createEnhancedReceptionist
  // Removed UI calls
  const receptionist = engine.addEntity()
  Transform.create(receptionist, {
    position: Vector3.create(5, 2, 5),
    scale: Vector3.create(0.8, 2, 0.8)
  })
  MeshRenderer.setCylinder(receptionist)
  Material.setPbrMaterial(receptionist, aluminumMaterial)

  pointerEventsSystem.onPointerDown(
    { entity: receptionist, opts: { button: InputAction.IA_PRIMARY, hoverText: '🤖 Hablar con recepcionista' } },
    () => {
      console.log("👋 Interacción con recepcionista")

      AudioSource.createOrReplace(receptionist, {
        audioClipUrl: 'sounds/reception-voice.wav',
        volume: 0.7,
        playing: true
      })
      // ui.displayAnnouncement removed
    }
  )
  console.log("🤖 Recepcionista interactivo creado")
}

const SeatState = engine.defineComponent('seatState', {
  occupiedBy: Schemas.Optional(Schemas.Entity)
})

export function createDrone() {
  const drone = engine.addEntity()
  Transform.create(drone, {
    position: Vector3.create(8, 21, 8),
    scale: Vector3.create(2, 0.5, 1)
  })
  MeshRenderer.setBox(drone)
  Material.setPbrMaterial(drone, aluminumMaterial)

  const seat1 = engine.addEntity()
  Transform.create(seat1, {
    position: Vector3.create(-0.5, 0.5, 0),
    parent: drone
  })
  SeatState.create(seat1, { occupiedBy: undefined })

  const seat2 = engine.addEntity()
  Transform.create(seat2, {
    position: Vector3.create(0.5, 0.5, 0),
    parent: drone
  })
  SeatState.create(seat2, { occupiedBy: undefined })

  const seats = [seat1, seat2]

  pointerEventsSystem.onPointerDown(
    { entity: drone, opts: { button: InputAction.IA_PRIMARY, hoverText: 'Subir / Bajar del Drone' } },
    () => {
      const player = engine.PlayerEntity
      const playerTransform = Transform.getMutable(player)

      // Simple logic without UI
      let boarded = false
      for (const seat of seats) {
        const seatState = SeatState.get(seat)
        if (seatState.occupiedBy === player) {
          playerTransform.parent = undefined
          SeatState.getMutable(seat).occupiedBy = undefined
          console.log("Has bajado del drone.")
          return
        }
      }

      for (const seat of seats) {
        const seatState = SeatState.get(seat)
        if (!seatState.occupiedBy) {
          playerTransform.parent = seat
          SeatState.getMutable(seat).occupiedBy = player
          console.log("¡Bienvenido a bordo del drone!")
          boarded = true
          return
        }
      }
      if(!boarded) console.log("El drone está lleno.")
    }
  )


  const propeller1 = engine.addEntity()
  Transform.create(propeller1, {
    position: Vector3.create(0, 0.25, 0.7),
    scale: Vector3.create(1.5, 0.1, 0.1),
    parent: drone
  })
  MeshRenderer.setBox(propeller1)

  const propeller2 = engine.addEntity()
  Transform.create(propeller2, {
    position: Vector3.create(0, 0.25, -0.7),
    scale: Vector3.create(1.5, 0.1, 0.1),
    parent: drone
  })
  MeshRenderer.setBox(propeller2)

  utils.perpetualMotions.startRotation(drone, Quaternion.fromEulerDegrees(0, 30, 0))
  
  utils.perpetualMotions.startRotation(propeller1, Quaternion.fromEulerDegrees(0, 1080, 0))
  utils.perpetualMotions.startRotation(propeller2, Quaternion.fromEulerDegrees(0, 1080, 0))


  AudioSource.create(drone, {
    audioClipUrl: 'sounds/drone-helices.wav',
    loop: true,
    volume: 0.3,
    playing: true
  })

  console.log("🚁 Drone biplaza abordable creado")
}

export function createElevator() {
  // Legacy function
  const elevator = engine.addEntity()
  Transform.create(elevator, {
    position: Vector3.create(13, 1, 8),
    scale: Vector3.create(2, 3, 2)
  })
  MeshRenderer.setBox(elevator)
  Material.setPbrMaterial(elevator, aluminumMaterial)

  pointerEventsSystem.onPointerDown(
    { entity: elevator, opts: { button: InputAction.IA_PRIMARY, hoverText: '🛗 Usar ascensor' } },
    () => {
      console.log("🛗 Ascensor activado")
      // showElevatorUI(elevator) // Removed
    }
  )
  console.log("🛗 Ascensor interactivo creado")
}
