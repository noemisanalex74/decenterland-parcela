import { engine, Transform, AudioSource } from '@dcl/sdk/ecs'
import { Vector3 } from '@dcl/sdk/math'

// Simple simulation of footsteps based on player position change would require a system tracking player.
// Since we cannot attach scripts to player easily without avatar modifier, we will put invisible triggers on the floor
// that play a sound once when entered.

import * as utils from '@dcl-sdk/utils'

export function createDynamicFootsteps() {
    // We place a few triggers in key areas
    const locations = [
        Vector3.create(8, 1, 8), // Lobby center
        Vector3.create(8, 5, 8), // Office
        Vector3.create(8, 17, 8) // Roof
    ]

    locations.forEach(pos => {
        const entity = engine.addEntity()
        Transform.create(entity, { position: pos })
        AudioSource.create(entity, { audioClipUrl: 'sounds/footstep.wav', volume: 0.2 })

        const triggerEntity = engine.addEntity()
        Transform.create(triggerEntity, { position: pos })

        utils.triggers.addTrigger(
            triggerEntity,
            utils.NO_LAYERS,
            utils.LAYER_1,
            [{ type: 'box', scale: Vector3.create(4, 1, 4) }],
            () => {
               // Play sound on enter
               AudioSource.getMutable(entity).playing = true
               // Reset after short delay to allow re-trigger?
               // AudioSource handles one-shot if loop is false.
            }
        )
    })
}
