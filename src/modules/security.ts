import {
    engine,
    Transform,
    MeshRenderer,
    Material,
    Entity
  } from '@dcl/sdk/ecs'
  import { Vector3, Quaternion, Color4 } from '@dcl/sdk/math'
  import * as utils from '@dcl-sdk/utils'

  export function createSecurityDrones() {
      // Drone 1
      const drone = engine.addEntity()
      Transform.create(drone, {
          position: Vector3.create(2, 5, 2),
          scale: Vector3.create(0.5, 0.2, 0.5)
      })
      MeshRenderer.setBox(drone)
      Material.setPbrMaterial(drone, { albedoColor: Color4.Black() })

      // Patrol path
      const path = [
          Vector3.create(2, 5, 2),
          Vector3.create(14, 5, 2),
          Vector3.create(14, 5, 14),
          Vector3.create(2, 5, 14)
      ]

      let targetIndex = 0

      utils.timers.setInterval(() => {
          targetIndex = (targetIndex + 1) % path.length
          const target = path[targetIndex]
          const currentPos = Transform.get(drone).position

          utils.tweens.startTranslation(
              drone,
              currentPos,
              target,
              5, // 5 seconds to reach
              utils.InterpolationType.LINEAR
          )

          // Face target
          Transform.getMutable(drone).rotation = Quaternion.fromLookAt(currentPos, target)
      }, 5000)
  }
