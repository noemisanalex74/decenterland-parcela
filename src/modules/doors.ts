import {
    engine,
    Transform,
    MeshRenderer,
    Material,
    AudioSource,
    Entity
  } from '@dcl/sdk/ecs'
  import { Vector3 } from '@dcl/sdk/math'
  import * as utils from '@dcl-sdk/utils'
  import { glassMaterial, aluminumMaterial } from './materials'

  export function createSlidingDoors() {
    const doorPositions = [
      { pos: Vector3.create(8, 1, 0.1), scale: Vector3.create(2, 3, 0.1), triggerSize: Vector3.create(4, 4, 4) }, // Main Entrance
      { pos: Vector3.create(5, 5, 2), scale: Vector3.create(1.5, 2.5, 0.1), triggerSize: Vector3.create(3, 3, 3) }, // Office 1
      { pos: Vector3.create(11, 5, 2), scale: Vector3.create(1.5, 2.5, 0.1), triggerSize: Vector3.create(3, 3, 3) } // Office 2
    ]

    doorPositions.forEach((config) => {
      // Left Panel
      const leftPanel = engine.addEntity()
      Transform.create(leftPanel, {
        position: Vector3.create(config.pos.x - config.scale.x/4, config.pos.y + config.scale.y/2, config.pos.z),
        scale: Vector3.create(config.scale.x/2, config.scale.y, config.scale.z)
      })
      MeshRenderer.setBox(leftPanel)
      Material.setPbrMaterial(leftPanel, glassMaterial)

      // Right Panel
      const rightPanel = engine.addEntity()
      Transform.create(rightPanel, {
        position: Vector3.create(config.pos.x + config.scale.x/4, config.pos.y + config.scale.y/2, config.pos.z),
        scale: Vector3.create(config.scale.x/2, config.scale.y, config.scale.z)
      })
      MeshRenderer.setBox(rightPanel)
      Material.setPbrMaterial(rightPanel, glassMaterial)

      // Trigger Area
      const triggerEntity = engine.addEntity()
      Transform.create(triggerEntity, {
        position: Vector3.create(config.pos.x, config.pos.y, config.pos.z)
      })

      utils.triggers.addTrigger(
        triggerEntity,
        utils.NO_LAYERS,
        utils.LAYER_1,
        [{ type: 'box', scale: config.triggerSize }],
        () => {
            // Enter
            utils.tweens.startTranslation(leftPanel, Transform.get(leftPanel).position, Vector3.create(config.pos.x - config.scale.x/1.2, config.pos.y + config.scale.y/2, config.pos.z), 0.5, utils.InterpolationType.EASEOUTELASTIC)
            utils.tweens.startTranslation(rightPanel, Transform.get(rightPanel).position, Vector3.create(config.pos.x + config.scale.x/1.2, config.pos.y + config.scale.y/2, config.pos.z), 0.5, utils.InterpolationType.EASEOUTELASTIC)
        },
        () => {
            // Exit
            utils.tweens.startTranslation(leftPanel, Transform.get(leftPanel).position, Vector3.create(config.pos.x - config.scale.x/4, config.pos.y + config.scale.y/2, config.pos.z), 0.5, utils.InterpolationType.EASEINQUAD)
            utils.tweens.startTranslation(rightPanel, Transform.get(rightPanel).position, Vector3.create(config.pos.x + config.scale.x/4, config.pos.y + config.scale.y/2, config.pos.z), 0.5, utils.InterpolationType.EASEINQUAD)
        }
      )
    })

    console.log("Sliding Doors Created")
  }
