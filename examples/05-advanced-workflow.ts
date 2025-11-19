/**
 * Example 05: Advanced Workflow
 * 
 * This example demonstrates a complete business workflow combining:
 * - Guest registration
 * - Door control
 * - Event logging
 * - Cleanup
 */

import { createCommandBuilder, createTcpClient, AccessMode, MessageCode } from '../src/index';

console.log('========================================');
console.log('Example 05: Advanced Workflow');
console.log('========================================\n');

// ==================== Complete Visitor Check-In Workflow ====================

console.log('Workflow: Complete visitor check-in process\n');

const visitorCheckInWorkflow = createCommandBuilder('admin')
  // Step 1: Add guest credentials
  .addSetGuest({
    area: 0,
    node: 1,
    userAddress: 10100,
    tagUID: '0x00000000VISITOR01',
    beginTime: new Date(),
    endTime: new Date(Date.now() + 8 * 60 * 60 * 1000), // 8 hours
    pin: 9999,
    mode: AccessMode.CARD_AND_PIN,
  })
  // Step 2: Log arrival event
  .addCreateEventLog({
    nodeId: 1,
    messageCode: MessageCode.ACCESS_LOG,
    door: 1,
    userAddress: 10100,
    tagUID: '0x00000000VISITOR01',
  })
  // Step 3: Open door for entry
  .addRemoteIOControl({
    area: 0,
    node: 1,
    outputPoint: 256,
    state: 1,
    value: 5,
  })
  .build();

console.log('Visitor Check-In Steps:');
console.log('1. Register guest credentials (8-hour access)');
console.log('2. Log visitor arrival');
console.log('3. Open door for entry');
console.log();
console.log('Command JSON:');
console.log(JSON.stringify(visitorCheckInWorkflow, null, 2));
console.log();

// ==================== Complete Visitor Check-Out Workflow ====================

console.log('Workflow: Complete visitor check-out process\n');

const visitorCheckOutWorkflow = createCommandBuilder('admin')
  // Step 1: Log departure event
  .addCreateEventLog({
    nodeId: 1,
    messageCode: MessageCode.ACCESS_LOG,
    door: 1,
    userAddress: 10100,
    tagUID: '0x00000000VISITOR01',
  })
  // Step 2: Remove guest credentials
  .addDeleteGuest({
    area: 0,
    node: 1,
    userAddress: 10100,
  })
  .build();

console.log('Visitor Check-Out Steps:');
console.log('1. Log visitor departure');
console.log('2. Remove guest credentials');
console.log();
console.log('Command JSON:');
console.log(JSON.stringify(visitorCheckOutWorkflow, null, 2));
console.log();

// ==================== Emergency Procedure ====================

console.log('Workflow: Emergency evacuation procedure\n');

const emergencyProcedure = createCommandBuilder('admin')
  // Open all doors simultaneously
  .addRemoteIOControl({
    area: 0,
    node: 1,
    outputPoint: 256,
    state: 1,
    value: 60, // Keep open for 1 minute
  })
  .addRemoteIOControl({
    area: 0,
    node: 2,
    outputPoint: 256,
    state: 1,
    value: 60,
  })
  .addRemoteIOControl({
    area: 0,
    node: 3,
    outputPoint: 256,
    state: 1,
    value: 60,
  })
  .addRemoteIOControl({
    area: 0,
    node: 4,
    outputPoint: 256,
    state: 1,
    value: 60,
  })
  // Log emergency event
  .addCreateEventLog({
    nodeId: 1,
    messageCode: MessageCode.ACCESS_LOG,
    door: 1,
    userAddress: 0,
    tagUID: '0x0000000000000000',
  })
  .build();

console.log('Emergency Procedure Steps:');
console.log('1. Open all doors (nodes 1-4) for 60 seconds');
console.log('2. Log emergency event');
console.log();
console.log('Command JSON:');
console.log(JSON.stringify(emergencyProcedure, null, 2));
console.log();

// ==================== Daily Cleanup Workflow ====================

console.log('Workflow: End-of-day cleanup\n');

const dailyCleanup = createCommandBuilder('admin')
  // Query server version
  .addReadVersion()
  // Check controllers status
  .addQueryControllerStatus({
    area: 0,
    startNode: 1,
    endNode: 5,
  })
  // Remove all temporary guests
  .addBatchDeleteGuests({
    area: 0,
    node: 1,
    startAddress: 10001,
    endAddress: 10999,
  })
  .build();

console.log('Daily Cleanup Steps:');
console.log('1. Verify server version');
console.log('2. Check all controllers');
console.log('3. Remove temporary guests (10001-10999)');
console.log();
console.log('Command JSON:');
console.log(JSON.stringify(dailyCleanup, null, 2));
console.log();

// ==================== Full Integration Example (Commented) ====================

console.log('Full Integration Example:\n');
console.log(`
/*
// This is a complete example showing how to connect and execute workflows

async function runCompleteWorkflow() {
  // Step 1: Create TCP client
  const client = createTcpClient('192.168.1.100', 621, { debug: true });
  
  try {
    // Step 2: Connect to server
    console.log('Connecting to 701Server...');
    await client.connect();
    
    // Step 3: Visitor check-in
    console.log('Processing visitor check-in...');
    const checkInResponse = await client.sendCommand(visitorCheckInWorkflow);
    console.log('Check-in response:', checkInResponse);
    
    // Step 4: Wait for visitor to leave (simulate)
    console.log('Waiting for visitor activity...');
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    // Step 5: Visitor check-out
    console.log('Processing visitor check-out...');
    const checkOutResponse = await client.sendCommand(visitorCheckOutWorkflow);
    console.log('Check-out response:', checkOutResponse);
    
    console.log('Workflow completed successfully!');
    
  } catch (error) {
    console.error('Workflow error:', error);
  } finally {
    // Step 6: Disconnect
    client.disconnect();
    console.log('Disconnected from server');
  }
}

// Uncomment to run:
// await runCompleteWorkflow();
*/
`);

// ==================== Summary ====================

console.log('========================================');
console.log('Summary:');
console.log('- Check-in: Guest + Event + Door');
console.log('- Check-out: Event + Cleanup');
console.log('- Emergency: Multiple doors + Logging');
console.log('- Daily cleanup: Status + Batch delete');
console.log();
console.log('Key Concepts:');
console.log('- Batch multiple commands in one request');
console.log('- Combine different command types');
console.log('- Handle real-world business processes');
console.log('- Proper error handling with try/catch');
console.log('========================================');
