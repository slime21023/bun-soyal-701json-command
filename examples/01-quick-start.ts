/**
 * Example 01: Quick Start
 * 
 * This is the simplest example to get you started with the SOYAL 701 library.
 * It demonstrates how to build commands and view the JSON output.
 * 
 * Note: This example does NOT connect to a real server.
 * It only shows how to construct commands.
 */

import { createCommandBuilder, AccessMode } from '../src/index';

console.log('========================================');
console.log('Example 01: Quick Start');
console.log('========================================\n');

// ==================== Step 1: Read Version ====================

console.log('Step 1: Build a read version command\n');

const readVersionRequest = createCommandBuilder('admin')
  .addReadVersion()
  .build();

console.log('Command JSON:');
console.log(JSON.stringify(readVersionRequest, null, 2));
console.log();

// ==================== Step 2: Query Controller Status ====================

console.log('Step 2: Build a query controller status command\n');

const queryStatusRequest = createCommandBuilder('monitor')
  .addQueryControllerStatus({
    area: 0,
    startNode: 1,
    endNode: 3,
  })
  .build();

console.log('Command JSON:');
console.log(JSON.stringify(queryStatusRequest, null, 2));
console.log();

// ==================== Step 3: Set Guest (Add Temporary Access) ====================

console.log('Step 3: Build a set guest command\n');

// Create a guest with card-only access for today
const now = new Date();
const endOfDay = new Date(now);
endOfDay.setHours(23, 59, 0, 0);

const setGuestRequest = createCommandBuilder('admin')
  .addSetGuest({
    area: 0,
    node: 1,
    userAddress: 10001,
    tagUID: '0x000000003A5B67DE',
    beginTime: now,
    endTime: endOfDay,
    mode: AccessMode.CARD_ONLY,
  })
  .build();

console.log('Command JSON:');
console.log(JSON.stringify(setGuestRequest, null, 2));
console.log();

// ==================== Step 4: Batch Commands ====================

console.log('Step 4: Build multiple commands in one request\n');

const batchRequest = createCommandBuilder('admin')
  .addReadVersion()
  .addQueryControllerStatus({ area: 0, startNode: 1, endNode: 2 })
  .addSetGuest({
    area: 0,
    node: 1,
    userAddress: 10002,
    tagUID: '0x0000000012345678',
    beginTime: now,
    endTime: endOfDay,
    mode: AccessMode.CARD_ONLY,
  })
  .build();

console.log('Command JSON:');
console.log(JSON.stringify(batchRequest, null, 2));
console.log();

// ==================== Summary ====================

console.log('========================================');
console.log('Summary:');
console.log('- Created 4 different command types');
console.log('- Used fluent API for easy chaining');
console.log('- All commands are type-safe');
console.log();
console.log('Next Steps:');
console.log('1. See 02-guest-management.ts for full guest workflow');
console.log('2. See 03-door-control.ts for door control examples');
console.log('3. Configure config.ts to connect to a real server');
console.log('========================================');
