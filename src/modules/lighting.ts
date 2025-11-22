import { engine, Entity, Material, MeshRenderer, Transform, Schemas } from '@dcl/sdk/ecs'
import { Color3, Color4, Vector3 } from '@dcl/sdk/math'
// import { EnvironmentApi } from '@dcl/sdk/apis' // Removed as it causes issues if not set up
import * as utils from '@dcl-sdk/utils'

export const NightLight = engine.defineComponent('nightLight', { isOn: Schemas.Boolean })

const lightOnMaterial = {
    emissiveColor: Color3.Yellow(),
    emissiveIntensity: 2,
    albedoColor: Color4.Yellow()
}

const lightOffMaterial = {
    emissiveColor: Color3.Black(),
    emissiveIntensity: 0,
    albedoColor: Color4.Gray()
}

export function createBuildingLights() {
    const lightPositions = [
        Vector3.create(5, 7, 2), 
        Vector3.create(11, 7, 2),
        Vector3.create(8, 11, 2),
        Vector3.create(3, 15, 13),
        Vector3.create(13, 15, 13),
        Vector3.create(0.5, 19, 0.5),
        Vector3.create(15.5, 19, 0.5),
        Vector3.create(0.5, 19, 15.5),
        Vector3.create(15.5, 19, 15.5)
    ]

    lightPositions.forEach(pos => {
        const light = engine.addEntity()
        Transform.create(light, {
            position: pos,
            scale: Vector3.create(0.2, 0.2, 0.2)
        })
        MeshRenderer.setSphere(light)
        Material.setPbrMaterial(light, lightOffMaterial)
        NightLight.create(light, { isOn: false })
    })

    console.log("💡 Sistema de iluminación dinámica creado.")
}

export function manageNightLights() {
    // Mocking night mode based on system time for simplicity if API fails
    // or we can use a simple timer loop in a system.
    // The previous code used EnvironmentApi which might be tricky in preview.
    // I'll stick to a simple check or just random switching for effect if real time isn't available.
    // Actually, let's just cycle it every 60 seconds.

    const time = Date.now() / 1000
    const isNight = (time % 120) > 60 // 60s day, 60s night loop

    const lights = engine.getEntitiesWith(NightLight)
    for (const [entity, lightState] of lights) {
        if (isNight && !lightState.isOn) {
            Material.setPbrMaterial(entity, lightOnMaterial)
            NightLight.getMutable(entity).isOn = true
        } else if (!isNight && lightState.isOn) {
            Material.setPbrMaterial(entity, lightOffMaterial)
            NightLight.getMutable(entity).isOn = false
        }
    }
}

// New Smart Lights
export function createSmartLights() {
    const lights = [
        { pos: Vector3.create(5, 7, 2), trigger: Vector3.create(5, 5, 2), size: Vector3.create(4, 3, 4) },
        { pos: Vector3.create(11, 7, 2), trigger: Vector3.create(11, 5, 2), size: Vector3.create(4, 3, 4) }
    ]

    lights.forEach(lightData => {
        const lightSource = engine.addEntity()
        Transform.create(lightSource, {
            position: lightData.pos,
            scale: Vector3.create(0.5, 0.1, 0.5)
        })
        MeshRenderer.setBox(lightSource)

        const matOff = { albedoColor: Color4.Gray(), emissiveIntensity: 0, emissiveColor: Color3.Black() }
        const matOn = { albedoColor: Color4.Yellow(), emissiveColor: Color3.Yellow(), emissiveIntensity: 2 }

        Material.setPbrMaterial(lightSource, matOff)

        const trigger = engine.addEntity()
        Transform.create(trigger, { position: lightData.trigger })

        utils.triggers.addTrigger(
            trigger,
            utils.NO_LAYERS,
            utils.LAYER_1,
            [{ type: 'box', scale: lightData.size }],
            () => {
                Material.setPbrMaterial(lightSource, matOn)
            },
            () => {
                Material.setPbrMaterial(lightSource, matOff)
            }
        )
    })
    console.log("Smart Lights Created")
}
