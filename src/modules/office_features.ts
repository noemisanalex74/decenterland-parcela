import {
    engine,
    Transform,
    MeshRenderer,
    Material,
    AudioSource,
    pointerEventsSystem,
    InputAction,
    Entity
  } from '@dcl/sdk/ecs'
  import { Vector3, Color4 } from '@dcl/sdk/math'
  import * as utils from '@dcl-sdk/utils'

  export function createCoffeeMachine() {
    const machine = engine.addEntity()
    Transform.create(machine, {
        position: Vector3.create(10, 5, 2), // Office floor 1
        scale: Vector3.create(0.5, 0.8, 0.5)
    })
    MeshRenderer.setBox(machine)
    Material.setPbrMaterial(machine, { albedoColor: Color4.Black(), metallic: 0.8 })

    // Spout
    const spout = engine.addEntity()
    Transform.create(spout, { position: Vector3.create(0, 0.2, 0.3), scale: Vector3.create(0.1, 0.1, 0.2), parent: machine })
    MeshRenderer.setBox(spout)

    pointerEventsSystem.onPointerDown(
        { entity: machine, opts: { button: InputAction.IA_PRIMARY, hoverText: 'Get Coffee' } },
        () => {
            console.log("Brewing coffee...")
            AudioSource.createOrReplace(machine, {
                audioClipUrl: 'sounds/coffee-brew.wav',
                playing: true
            })
            // Visual feedback (steam) could be added here
        }
    )
  }

  export function createConferenceRoom() {
      // Table
      const table = engine.addEntity()
      Transform.create(table, {
          position: Vector3.create(8, 9, 8), // Floor 2
          scale: Vector3.create(3, 0.1, 5)
      })
      MeshRenderer.setBox(table)
      Material.setPbrMaterial(table, { albedoColor: {r:0.5, g:0.3, b:0.1, a:1} }) // Wood-ish

      // Screen
      const screen = engine.addEntity()
      Transform.create(screen, {
          position: Vector3.create(8, 11, 10.9),
          scale: Vector3.create(4, 2, 0.1)
      })
      MeshRenderer.setBox(screen)

      const slides = [
          Color4.White(),
          Color4.Red(),
          Color4.Blue()
      ]
      let currentSlide = 0

      Material.setPbrMaterial(screen, { albedoColor: slides[0] })

      pointerEventsSystem.onPointerDown(
        { entity: screen, opts: { button: InputAction.IA_PRIMARY, hoverText: 'Next Slide' } },
        () => {
            currentSlide = (currentSlide + 1) % slides.length
            Material.setPbrMaterial(screen, { albedoColor: slides[currentSlide] })
        }
    )
  }
