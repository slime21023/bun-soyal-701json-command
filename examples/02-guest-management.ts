/**
 * Example 02: Guest Management
 * 
 * This example demonstrates a complete guest access workflow:
 * - Add temporary guest with time limits
 * - Add guest with PIN code
 * - Remove guest
 * - Batch delete multiple guests
 * 
 * To connect to a real server:
 * 1. Copy config.example.ts to config.ts
 * 2. Update with your 701Server settings
 * 3. Uncomment the TCP client code below
 */

import { createCommandBuilder, AccessMode, DateTimeHelper } from '../src/index';
// import { createTcpClient } from '../src/index';
// import { SERVER_CONFIG } from './config';

console.log('========================================');
console.log('Example 02: Guest Management');
console.log('========================================\n');

// ==================== Scenario 1: Add Temporary Guest (8 hours) ====================

console.log('Scenario 1: Add temporary guest with 8-hour access\n');

const now = new Date();
const eightHoursLater = new Date(now.getTime() + 8 * 60 * 60 * 1000);

const tempGuestRequest = createCommandBuilder('admin')
  .addSetGuest({
    area: 0,
    node: 1,
    userAddress: 10001,
    tagUID: '0x000000003A5B67DE',
    beginTime: now,
    endTime: eightHoursLater,
    mode: AccessMode.CARD_ONLY,
  })
  .build();

console.log('Guest Details:');
console.log('- User Address: 10001');
console.log('- Card UID: 0x000000003A5B67DE');
console.log('- Valid From:', DateTimeHelper.toGuestDateTime(now));
console.log('- Valid Until:', DateTimeHelper.toGuestDateTime(eightHoursLater));
console.log('- Access Mode: Card Only');
console.log();
console.log('Command JSON:');
console.log(JSON.stringify(tempGuestRequest, null, 2));
console.log();

// ==================== Scenario 2: Add Guest with PIN ====================

console.log('Scenario 2: Add guest with card + PIN requirement\n');

const startOfDay = new Date();
startOfDay.setHours(0, 0, 0, 0);
const endOfDay = new Date();
endOfDay.setHours(23, 59, 0, 0);

const pinGuestRequest = createCommandBuilder('admin')
  .addSetGuest({
    area: 0,
    node: 1,
    userAddress: 10002,
    tagUID: '0x0000000012345678',
    beginTime: startOfDay,
    endTime: endOfDay,
    pin: 1234,
    mode: AccessMode.CARD_AND_PIN,
  })
  .build();

console.log('Guest Details:');
console.log('- User Address: 10002');
console.log('- Card UID: 0x0000000012345678');
console.log('- PIN: 1234');
console.log('- Valid From:', DateTimeHelper.toGuestDateTime(startOfDay));
console.log('- Valid Until:', DateTimeHelper.toGuestDateTime(endOfDay));
console.log('- Access Mode: Card + PIN');
console.log();
console.log('Command JSON:');
console.log(JSON.stringify(pinGuestRequest, null, 2));
console.log();

// ==================== Scenario 3: Add Long-term Guest ====================

console.log('Scenario 3: Add long-term guest (1 month access)\n');

const startDate = new Date('2024-12-01 00:00');
const endDate = new Date('2024-12-31 23:59');

const longTermGuestRequest = createCommandBuilder('admin')
  .addSetGuest({
    area: 0,
    node: 1,
    userAddress: 10003,
    tagUID: '0x00000000ABCDEF12',
    beginTime: startDate,
    endTime: endDate,
    mode: AccessMode.CARD_ONLY,
  })
  .build();

console.log('Guest Details:');
console.log('- User Address: 10003');
console.log('- Card UID: 0x00000000ABCDEF12');
console.log('- Valid Period: December 2024');
console.log();
console.log('Command JSON:');
console.log(JSON.stringify(longTermGuestRequest, null, 2));
console.log();

// ==================== Scenario 4: Remove Single Guest ====================

console.log('Scenario 4: Remove single guest\n');

const removeGuestRequest = createCommandBuilder('admin')
  .addDeleteGuest({
    area: 0,
    node: 1,
    userAddress: 10001,
  })
  .build();

console.log('Removing guest at address: 10001');
console.log();
console.log('Command JSON:');
console.log(JSON.stringify(removeGuestRequest, null, 2));
console.log();

// ==================== Scenario 5: Batch Delete Guests ====================

console.log('Scenario 5: Batch delete multiple guests\n');

const batchDeleteRequest = createCommandBuilder('admin')
  .addBatchDeleteGuests({
    area: 0,
    node: 1,
    startAddress: 10001,
    endAddress: 10100,
  })
  .build();

console.log('Deleting guests: 10001 - 10100');
console.log();
console.log('Command JSON:');
console.log(JSON.stringify(batchDeleteRequest, null, 2));
console.log();

// ==================== Scenario 6: Complete Guest Workflow ====================

console.log('Scenario 6: Complete workflow - Add, use, then remove\n');

const workflowRequest = createCommandBuilder('admin')
  // Step 1: Add guest
  .addSetGuest({
    area: 0,
    node: 1,
    userAddress: 10050,
    tagUID: '0x00000000CAFE1234',
    beginTime: now,
    endTime: eightHoursLater,
    pin: 5678,
    mode: AccessMode.CARD_AND_PIN,
  })
  // Step 2: After guest leaves, remove access
  .addDeleteGuest({
    area: 0,
    node: 1,
    userAddress: 10050,
  })
  .build();

console.log('Workflow:');
console.log('1. Add guest 10050 with 8-hour access');
console.log('2. Guest uses card + PIN to enter');
console.log('3. After visit, remove guest access');
console.log();
console.log('Command JSON:');
console.log(JSON.stringify(workflowRequest, null, 2));
console.log();

// ==================== Connect to Real Server (Optional) ====================

console.log('To connect to a real 701Server:\n');
console.log('1. Copy config.example.ts to config.ts');
console.log('2. Update with your server settings');
console.log('3. Uncomment the code below:\n');
console.log(`
/*
async function runGuestManagement() {
  const client = createTcpClient(
    SERVER_CONFIG.host,
    SERVER_CONFIG.port,
    { debug: SERVER_CONFIG.debug }
  );
  
  try {
    console.log('Connecting to 701Server...');
    await client.connect();
    
    console.log('Sending command...');
    const response = await client.sendCommand(tempGuestRequest);
    
    console.log('Response:');
    console.log(JSON.stringify(response, null, 2));
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    client.disconnect();
  }
}

// Uncomment to run:
// await runGuestManagement();
*/
`);

// ==================== Summary ====================

console.log('========================================');
console.log('Summary:');
console.log('- Temporary guest (8 hours): User 10001');
console.log('- Guest with PIN: User 10002');
console.log('- Long-term guest: User 10003');
console.log('- Removed guest: User 10001');
console.log('- Batch delete: Users 10001-10100');
console.log();
console.log('Next: See 03-door-control.ts for door control');
console.log('========================================');
