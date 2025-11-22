import { engine } from '@dcl/sdk/ecs'
import { createBuilding, createOffices } from './modules/building'
import { createAGPSign, createGallery } from './modules/gallery'
import { createDrone } from './modules/interactives' // Keep Drone
import { createBuildingLights, manageNightLights } from './modules/lighting'
import { createAudioZones } from './modules/audio'

// New Imports
import { createFunctionalElevator } from './modules/elevator'
import { createSlidingDoors } from './modules/doors'
import { createTeleportPads } from './modules/teleports'
import { createSmartLights } from './modules/lighting' // Updated lighting module
import { createRooftopLounge, createVegetation, createRotatingLogo, createParticleFountain, createFloorSignage } from './modules/environment'
import { createEnhancedReceptionist } from './modules/receptionist'
import { createDynamicFootsteps } from './modules/footsteps'
import { createCoffeeMachine, createConferenceRoom } from './modules/office_features'
import { createGalleryInfo } from './modules/gallery_features'
import { createSecurityDrones } from './modules/security'
import { createDiscoFloor, createViewfinder, createWelcomeExperience } from './modules/misc_features'


export function main() {
  console.log("🚀 Iniciando AutoGestionPro HQ...")

  // Systems
  engine.addSystem(manageNightLights)

  // Core Building
  createBuilding()
  createOffices()
  createAGPSign()

  // Original Features
  createGallery()
  createDrone()

  // Improved Features (Replacements)
  // createReceptionist() -> Replaced by createEnhancedReceptionist
  createEnhancedReceptionist()

  // createElevator() -> Replaced by createFunctionalElevator
  createFunctionalElevator()

  // Audio
  createAudioZones()
  createDynamicFootsteps()

  // Movement & Interactive
  createSlidingDoors()
  createTeleportPads()

  // Environment
  createBuildingLights() // Keep original exterior lights
  createSmartLights() // Add new interior smart lights
  createRooftopLounge()
  createVegetation()
  createRotatingLogo()
  createParticleFountain()
  createFloorSignage()

  // New Features
  createCoffeeMachine()
  createConferenceRoom()
  createGalleryInfo()
  createSecurityDrones()
  createDiscoFloor()
  createViewfinder()
  createWelcomeExperience()

  console.log("✅ AutoGestionPro HQ completado con 20 mejoras.")
}
