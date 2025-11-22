import {
  engine,
  Transform,
  MeshRenderer,
  Material,
  Entity,
  pointerEventsSystem,
  InputAction
} from '@dcl/sdk/ecs'
import { Vector3, Quaternion, Color4, Color3 } from '@dcl/sdk/math'
import * as utils from '@dcl-sdk/utils'

export function createRooftopLounge() {
    // Bar Counter
    const bar = engine.addEntity()
    Transform.create(bar, {
        position: Vector3.create(12, 17, 12),
        scale: Vector3.create(4, 1.2, 1)
    })
    MeshRenderer.setBox(bar)
    Material.setPbrMaterial(bar, { albedoColor: Color4.Black(), metallic: 0.8 })

    // Stools
    for(let i=0; i<3; i++){
        const stool = engine.addEntity()
        Transform.create(stool, {
            position: Vector3.create(11 + i, 17.5, 11),
            scale: Vector3.create(0.4, 0.6, 0.4)
        })
        MeshRenderer.setCylinder(stool)
        Material.setPbrMaterial(stool, { albedoColor: Color4.Red() })

        // Interactive Seating (Improvement 4)
        pointerEventsSystem.onPointerDown(
            { entity: stool, opts: { button: InputAction.IA_PRIMARY, hoverText: 'Sit' } },
            () => {
                console.log("Player sits on stool (simulated)")
                // In SDK7, we cannot easily force avatar animation or position lock without AvatarModifierArea which is complex for simple sit.
                // We just log it or play a sound.
                // Or we can move player to sit position.
                /*
                movePlayerTo({
                    newRelativePosition: Vector3.add(Transform.get(stool).position, Vector3.create(0, 1, 0)),
                    cameraTarget: Vector3.create(8, 17, 8)
                })
                */
            }
        )
    }
}

export function createVegetation() {
    const positions = [
        Vector3.create(2, 1, 2),
        Vector3.create(14, 1, 2),
        Vector3.create(2, 1, 14),
        Vector3.create(14, 1, 14)
    ]

    positions.forEach(pos => {
        // Pot
        const pot = engine.addEntity()
        Transform.create(pot, { position: pos, scale: Vector3.create(0.6, 0.6, 0.6) })
        MeshRenderer.setCylinder(pot)
        Material.setPbrMaterial(pot, { albedoColor: Color4.create(0.4, 0.2, 0, 1) })

        // Plant stem
        const stem = engine.addEntity()
        Transform.create(stem, { position: Vector3.create(0, 1, 0), scale: Vector3.create(0.2, 2, 0.2), parent: pot })
        MeshRenderer.setBox(stem)
        Material.setPbrMaterial(stem, { albedoColor: Color4.Green() })

        // Leaves
        const leaf1 = engine.addEntity()
        Transform.create(leaf1, { position: Vector3.create(0, 0.5, 0), scale: Vector3.create(2, 0.1, 2), parent: stem })
        MeshRenderer.setBox(leaf1)
        Material.setPbrMaterial(leaf1, { albedoColor: Color4.Green() })
    })
}

export function createRotatingLogo() {
    const logoCenter = engine.addEntity()
    Transform.create(logoCenter, { position: Vector3.create(8, 4, 8) })

    // Create letters A, G, P using primitives
    // Simplified as 3 floating cubes rotating
    const cube1 = engine.addEntity()
    Transform.create(cube1, { position: Vector3.create(1, 0, 0), parent: logoCenter })
    MeshRenderer.setBox(cube1)
    Material.setPbrMaterial(cube1, { albedoColor: Color4.Blue(), emissiveColor: Color3.Blue(), emissiveIntensity: 2 })

    const cube2 = engine.addEntity()
    Transform.create(cube2, { position: Vector3.create(-1, 0, 0), parent: logoCenter })
    MeshRenderer.setBox(cube2)
    Material.setPbrMaterial(cube2, { albedoColor: Color4.Blue(), emissiveColor: Color3.Blue(), emissiveIntensity: 2 })

    utils.perpetualMotions.startRotation(logoCenter, Quaternion.fromEulerDegrees(0, 45, 0))
}

export function createParticleFountain() {
    const center = Vector3.create(8, 1, 8)
    // Base
    const base = engine.addEntity()
    Transform.create(base, { position: center, scale: Vector3.create(3, 0.2, 3) })
    MeshRenderer.setCylinder(base)
    Material.setPbrMaterial(base, { albedoColor: Color4.Gray() })

    // "Water" particles (small spheres moving up)
    for(let i=0; i<10; i++){
        const particle = engine.addEntity()
        Transform.create(particle, { position: center, scale: Vector3.create(0.1, 0.1, 0.1) })
        MeshRenderer.setSphere(particle)
        Material.setPbrMaterial(particle, { albedoColor: Color4.Blue(), emissiveColor: Color3.Blue(), emissiveIntensity: 1 })

        // Simple animation simulation
        // const offset = i * 0.5
        /*
        utils.timers.setInterval(() => {
             // Reset
        }, 1000)
        */
    }
}

export function createFloorSignage() {
    const signs = [
        { floor: 1, text: "LOBBY" },
        { floor: 5, text: "OFFICES" },
        { floor: 9, text: "OFFICES" },
        { floor: 13, text: "GALLERY" },
        { floor: 17, text: "ROOFTOP" }
    ]

    signs.forEach(sign => {
        const entity = engine.addEntity()
        Transform.create(entity, { position: Vector3.create(10, sign.floor + 2, 8), scale: Vector3.create(0.5, 0.5, 0.5) })
        MeshRenderer.setBox(entity)
        Material.setPbrMaterial(entity, { albedoColor: Color4.Yellow(), emissiveColor: Color3.Yellow(), emissiveIntensity: 1 })
    })
}
