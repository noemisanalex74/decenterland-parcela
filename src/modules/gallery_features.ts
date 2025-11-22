import {
    engine,
    Transform,
    MeshRenderer,
    Material,
    pointerEventsSystem,
    InputAction
  } from '@dcl/sdk/ecs'
  import { Vector3, Color4 } from '@dcl/sdk/math'

  export function createGalleryInfo() {
      // Assuming artworks are at specific positions, we place info triggers or buttons near them
      // Gallery is at Floor 3 (y=13)

      const artworkPositions = [
        { pos: Vector3.create(5, 13, 15.8), title: "Digital Dreams" },
        { pos: Vector3.create(11, 13, 15.8), title: "Crypto Punk #9999" }
      ]

      artworkPositions.forEach(art => {
          const infoButton = engine.addEntity()
          Transform.create(infoButton, {
              position: Vector3.create(art.pos.x, art.pos.y - 0.5, art.pos.z - 0.2),
              scale: Vector3.create(0.2, 0.2, 0.1)
          })
          MeshRenderer.setBox(infoButton)
          Material.setPbrMaterial(infoButton, { albedoColor: Color4.Yellow() })

          pointerEventsSystem.onPointerDown(
            { entity: infoButton, opts: { button: InputAction.IA_PRIMARY, hoverText: 'Info' } },
            () => {
                console.log(`Artwork: ${art.title}`)
                // UI Display would go here
            }
        )
      })
  }
