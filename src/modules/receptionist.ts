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
  import { Vector3 } from '@dcl/sdk/math'
  import { aluminumMaterial } from './materials'

  export function createEnhancedReceptionist() {
    const receptionist = engine.addEntity()
    Transform.create(receptionist, {
      position: Vector3.create(5, 1.5, 5), // Adjusted height
      scale: Vector3.create(0.8, 1.8, 0.8)
    })
    MeshRenderer.setCylinder(receptionist)
    Material.setPbrMaterial(receptionist, aluminumMaterial)

    // Floating Info Icon
    const icon = engine.addEntity()
    Transform.create(icon, { position: Vector3.create(0, 2.2, 0), scale: Vector3.create(0.2, 0.2, 0.2), parent: receptionist })
    MeshRenderer.setSphere(icon)
    Material.setPbrMaterial(icon, { albedoColor: { r: 1, g: 1, b: 0, a: 1 }, emissiveColor: { r: 1, g: 1, b: 0 }, emissiveIntensity: 1 })

    const greetings = [
        "Hola, bienvenido a AutoGestionPro.",
        "¿En qué puedo ayudarte hoy?",
        "Las oficinas están en los pisos 1 y 2.",
        "No te pierdas la galería de arte en el piso 3."
    ]

    pointerEventsSystem.onPointerDown(
      { entity: receptionist, opts: { button: InputAction.IA_PRIMARY, hoverText: 'Talk' } },
      () => {
        const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)]
        const time = new Date().toLocaleTimeString()

        console.log(`Receptionist: ${randomGreeting} It is currently ${time}.`)

        // Simple visual feedback
        Transform.getMutable(receptionist).scale.y = 1.9
        setTimeout(() => {
            // We can't easily use setTimeout without strict checks in some environments, but in SDK7 logic usually runs in systems.
            // For simple visual 'jump', we rely on system or tweens.
            // I'll skip the jump back for simplicity or use Tween if I had imported it.
             Transform.getMutable(receptionist).scale.y = 1.8
        }, 200)

        AudioSource.createOrReplace(receptionist, {
          audioClipUrl: 'sounds/reception-voice.wav',
          volume: 0.7,
          playing: true
        })
      }
    )
  }
