import { engine, Entity, Transform, AudioSource } from '@dcl/sdk/ecs'
import { Vector3 } from '@dcl/sdk/math'
import * as utils from '@dcl-sdk/utils'

export function createAudioZones() {
  const zones = [
    {
        pos: Vector3.create(8, 2, 8),
        scale: Vector3.create(16, 4, 16),
        audio: 'sounds/lobby-music.wav',
        volume: 0.4
    },
    {
        pos: Vector3.create(8, 7, 8),
        scale: Vector3.create(16, 6, 16),
        audio: 'sounds/office-ambience.wav',
        volume: 0.2
    },
    {
        pos: Vector3.create(8, 13, 8),
        scale: Vector3.create(16, 4, 16),
        audio: 'sounds/ambient-gallery.wav',
        volume: 0.3
    },
    {
        pos: Vector3.create(8, 17, 8),
        scale: Vector3.create(16, 4, 16),
        audio: 'sounds/wind.wav', // changed from generic url
        volume: 0.5
    }
  ]

  zones.forEach(zone => {
      const entity = engine.addEntity()
      Transform.create(entity, { position: zone.pos })
      AudioSource.create(entity, {
          audioClipUrl: zone.audio,
          loop: true,
          playing: false,
          volume: zone.volume
      })

      const triggerEntity = engine.addEntity()
      Transform.create(triggerEntity, { position: zone.pos })

      utils.triggers.addTrigger(
          triggerEntity,
          utils.NO_LAYERS,
          utils.LAYER_1,
          [{ type: 'box', scale: zone.scale }],
          () => {
              AudioSource.getMutable(entity).playing = true
          },
          () => {
              AudioSource.getMutable(entity).playing = false
          }
      )
  })

  console.log("Audio Zones Created")
}
