/**
 * Example 03: Door Control
 * 
 * This example shows how to control doors remotely:
 * - Open door for specific duration
 * - Close door
 * - Emergency open multiple doors
 */

import { createCommandBuilder } from '../src/index';

console.log('========================================');
console.log('Example 03: Door Control');
console.log('========================================\n');

// ==================== Scenario 1: Open Door ====================

console.log('Scenario 1: Open door for 5 seconds\n');

const openDoorRequest = createCommandBuilder('operator')
  .addRemoteIOControl({
    area: 0,
    node: 1,
    outputPoint: 256, // Standard door relay point
    state: 1,
    value: 5, // Keep open for 5 seconds
  })
  .build();

console.log('Command JSON:');
console.log(JSON.stringify(openDoorRequest, null, 2));
console.log();

// ==================== Scenario 2: Close Door ====================

console.log('Scenario 2: Close door immediately\n');

const closeDoorRequest = createCommandBuilder('operator')
  .addRemoteIOControl({
    area: 0,
    node: 1,
    outputPoint: 256,
    state: 0, // Close
  })
  .build();

console.log('Command JSON:');
console.log(JSON.stringify(closeDoorRequest, null, 2));
console.log();

// ==================== Scenario 3: Emergency Open Multiple Doors ====================

console.log('Scenario 3: Emergency - open all doors\n');

const emergencyOpenRequest = createCommandBuilder('admin')
  .addRemoteIOControl({
    area: 0,
    node: 1,
    outputPoint: 256,
    state: 1,
    value: 30, // Keep open for 30 seconds
  })
  .addRemoteIOControl({
    area: 0,
    node: 2,
    outputPoint: 256,
    state: 1,
    value: 30,
  })
  .addRemoteIOControl({
    area: 0,
    node: 3,
    outputPoint: 256,
    state: 1,
    value: 30,
  })
  .build();

console.log('Opening doors on nodes 1, 2, 3 for 30 seconds');
console.log();
console.log('Command JSON:');
console.log(JSON.stringify(emergencyOpenRequest, null, 2));
console.log();

// ==================== Summary ====================

console.log('========================================');
console.log('Summary:');
console.log('- Open door: Use state=1 with value (seconds)');
console.log('- Close door: Use state=0');
console.log('- Output point 256: Standard door relay');
console.log();
console.log('Next: See 04-event-logging.ts for event records');
console.log('========================================');
