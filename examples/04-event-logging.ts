/**
 * Example 04: Event Logging
 * 
 * This example demonstrates how to create event logs:
 * - Access log (door entry/exit)
 * - Attendance log (check in/out)
 * - Custom message codes
 */

import { createCommandBuilder, MessageCode, MessageSubCode } from '../src/index';

console.log('========================================');
console.log('Example 04: Event Logging');
console.log('========================================\n');

// ==================== Scenario 1: Access Log ====================

console.log('Scenario 1: Log door access event\n');

const accessLogRequest = createCommandBuilder('system')
  .addCreateEventLog({
    nodeId: 1,
    messageCode: MessageCode.ACCESS_LOG,
    door: 1,
    userAddress: 10001,
    tagUID: '0x000000003A5B67DE',
    datetime: new Date('2024-11-19T14:30:00'),
  })
  .build();

console.log('Event Details:');
console.log('- Type: Access Log');
console.log('- User: 10001');
console.log('- Door: 1');
console.log('- Time: 2024-11-19 14:30:00');
console.log();
console.log('Command JSON:');
console.log(JSON.stringify(accessLogRequest, null, 2));
console.log();

// ==================== Scenario 2: Attendance Check-In ====================

console.log('Scenario 2: Log attendance check-in\n');

const checkInRequest = createCommandBuilder('system')
  .addCreateEventLog({
    nodeId: 1,
    messageCode: MessageCode.ATTENDANCE_LOG,
    messageSubCode: MessageSubCode.REMOTE_ENTRY,
    door: 1,
    userAddress: 10002,
    tagUID: '0x0000000012345678',
  })
  .build();

console.log('Event Details:');
console.log('- Type: Attendance Log');
console.log('- Action: Check In (Entry)');
console.log('- User: 10002');
console.log('- Time: (server time)');
console.log();
console.log('Command JSON:');
console.log(JSON.stringify(checkInRequest, null, 2));
console.log();

// ==================== Scenario 3: Attendance Check-Out ====================

console.log('Scenario 3: Log attendance check-out\n');

const checkOutRequest = createCommandBuilder('system')
  .addCreateEventLog({
    nodeId: 1,
    messageCode: MessageCode.ATTENDANCE_LOG,
    messageSubCode: MessageSubCode.REMOTE_EXIT,
    door: 1,
    userAddress: 10002,
    tagUID: '0x0000000012345678',
  })
  .build();

console.log('Event Details:');
console.log('- Type: Attendance Log');
console.log('- Action: Check Out (Exit)');
console.log('- User: 10002');
console.log();
console.log('Command JSON:');
console.log(JSON.stringify(checkOutRequest, null, 2));
console.log();

// ==================== Scenario 4: Multiple Events ====================

console.log('Scenario 4: Log multiple events in one request\n');

const now = new Date();

const multipleEventsRequest = createCommandBuilder('system')
  .addCreateEventLog({
    nodeId: 1,
    messageCode: MessageCode.ATTENDANCE_LOG,
    messageSubCode: MessageSubCode.REMOTE_ENTRY,
    door: 1,
    userAddress: 10003,
    tagUID: '0x00000000ABCD1234',
    datetime: now,
  })
  .addCreateEventLog({
    nodeId: 1,
    messageCode: MessageCode.ACCESS_LOG,
    door: 1,
    userAddress: 10003,
    tagUID: '0x00000000ABCD1234',
    datetime: now,
  })
  .build();

console.log('Logging 2 events:');
console.log('1. Attendance check-in');
console.log('2. Door access');
console.log();
console.log('Command JSON:');
console.log(JSON.stringify(multipleEventsRequest, null, 2));
console.log();

// ==================== Message Codes Reference ====================

console.log('Message Codes Reference:\n');
console.log('Access Control:');
console.log(`- ACCESS_LOG (${MessageCode.ACCESS_LOG}): Door access events`);
console.log(`- ATTENDANCE_LOG (${MessageCode.ATTENDANCE_LOG}): Attendance tracking`);
console.log();
console.log('Sub-codes for Attendance:');
console.log(`- REMOTE_ENTRY (${MessageSubCode.REMOTE_ENTRY}): Check in`);
console.log(`- REMOTE_EXIT (${MessageSubCode.REMOTE_EXIT}): Check out`);
console.log();

// ==================== Summary ====================

console.log('========================================');
console.log('Summary:');
console.log('- Access logs track door entry/exit');
console.log('- Attendance logs track check in/out');
console.log('- Use sub-codes for detailed tracking');
console.log('- Datetime is optional (uses server time)');
console.log();
console.log('Next: See 05-advanced-workflow.ts for complete flows');
console.log('========================================');
