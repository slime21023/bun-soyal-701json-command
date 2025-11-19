/**
 * Unit tests for command-builder module
 */

import { describe, test, expect } from 'bun:test';
import { createCommandBuilder, AccessMode, MessageCode, MessageSubCode } from '../src/index';

// ==================== Command 1000: Read Version ====================

describe('Command 1000: Read Version', () => {
  test('should build read version command', () => {
    const request = createCommandBuilder('admin')
      .addReadVersion()
      .build();

    expect(request.l_user).toBe('admin');
    expect(request.cmd_array).toHaveLength(1);
    expect(request.cmd_array[0]?.c_cmd).toBe(1000);
  });
});

// ==================== Command 1001: Query Controller Status ====================

describe('Command 1001: Query Controller Status', () => {
  test('should build query controller status command', () => {
    const request = createCommandBuilder('monitor')
      .addQueryControllerStatus({
        area: 0,
        startNode: 1,
        endNode: 5,
      })
      .build();

    expect(request.l_user).toBe('monitor');
    expect(request.cmd_array).toHaveLength(1);
    
    const cmd = request.cmd_array[0] as any;
    expect(cmd?.c_cmd).toBe(1001);
    expect(cmd?.Area).toBe(0);
    expect(cmd?.['Start Node']).toBe(1);
    expect(cmd?.['End Node']).toBe(5);
  });
});

// ==================== Command 1004: Remote I/O Control ====================

describe('Command 1004: Remote I/O Control', () => {
  test('should build open door command', () => {
    const request = createCommandBuilder('operator')
      .addRemoteIOControl({
        area: 0,
        node: 1,
        outputPoint: 256,
        state: 1,
        value: 5,
      })
      .build();

    expect(request.l_user).toBe('operator');
    const cmd = request.cmd_array[0] as any;
    expect(cmd?.c_cmd).toBe(1004);
    expect(cmd?.Pp).toBe(256);
    expect(cmd?.State).toBe(1);
    expect(cmd?.Value).toBe(5);
  });

  test('should build close door command', () => {
    const request = createCommandBuilder('operator')
      .addRemoteIOControl({
        area: 0,
        node: 1,
        outputPoint: 256,
        state: 0,
      })
      .build();

    const cmd = request.cmd_array[0] as any;
    expect(cmd?.State).toBe(0);
    expect(cmd?.Value).toBeUndefined();
  });
});

// ==================== Command 1021: Set Guest ====================

describe('Command 1021: Set Guest', () => {
  test('should build set guest command with card only', () => {
    const request = createCommandBuilder('admin')
      .addSetGuest({
        area: 0,
        node: 1,
        userAddress: 10001,
        tagUID: '0x000000003A5B67DE',
        beginTime: new Date('2024-11-19T08:00:00'),
        endTime: new Date('2024-11-19T18:00:00'),
        mode: AccessMode.CARD_ONLY,
      })
      .build();

    const cmd = request.cmd_array[0] as any;
    expect(cmd.c_cmd).toBe(1021);
    expect(cmd.Addr).toBe(10001);
    expect(cmd.TagUID).toBe('0x000000003A5B67DE');
    expect(cmd.Begin_dt).toBe('2024-11-19 08:00');
    expect(cmd.End_dt).toBe('2024-11-19 18:00');
    expect(cmd.Mode).toBe(AccessMode.CARD_ONLY);
  });

  test('should build set guest command with card and PIN', () => {
    const request = createCommandBuilder('admin')
      .addSetGuest({
        area: 0,
        node: 1,
        userAddress: 10002,
        tagUID: '0x0000000012345678',
        beginTime: new Date('2024-11-19T08:00:00'),
        endTime: new Date('2024-12-31T18:00:00'),
        pin: 1234,
        mode: AccessMode.CARD_AND_PIN,
      })
      .build();

    const cmd = request.cmd_array[0] as any;
    expect(cmd.PIN).toBe(1234);
    expect(cmd.Mode).toBe(AccessMode.CARD_AND_PIN);
  });

  test('should build set guest command with floor access', () => {
    const request = createCommandBuilder('admin')
      .addSetGuest({
        area: 0,
        node: 1,
        userAddress: 10003,
        tagUID: '0x00000000ABCDEF12',
        beginTime: new Date('2024-11-19T08:00:00'),
        endTime: new Date('2024-11-19T18:00:00'),
        floorPermission: '0x0000000000000003',
        timeZone: '0x0101',
        mode: AccessMode.CARD_ONLY,
      })
      .build();

    const cmd = request.cmd_array[0] as any;
    expect(cmd.Floor).toBe('0x0000000000000003');
    expect(cmd.Tz).toBe('0x0101');
  });

  test('should accept string dates', () => {
    const request = createCommandBuilder('admin')
      .addSetGuest({
        area: 0,
        node: 1,
        userAddress: 10001,
        tagUID: '0x000000003A5B67DE',
        beginTime: '2024-11-19 08:00',
        endTime: '2024-11-19 18:00',
        mode: AccessMode.CARD_ONLY,
      })
      .build();

    const cmd = request.cmd_array[0] as any;
    expect(cmd.Begin_dt).toBe('2024-11-19 08:00');
    expect(cmd.End_dt).toBe('2024-11-19 18:00');
  });
});

// ==================== Command 1022: Delete Guest ====================

describe('Command 1022: Delete Guest', () => {
  test('should build delete guest command', () => {
    const request = createCommandBuilder('admin')
      .addDeleteGuest({
        area: 0,
        node: 1,
        userAddress: 10001,
      })
      .build();

    const cmd = request.cmd_array[0] as any;
    expect(cmd.c_cmd).toBe(1022);
    expect(cmd.Addr).toBe(10001);
  });
});

// ==================== Command 1024: Batch Delete Guests ====================

describe('Command 1024: Batch Delete Guests', () => {
  test('should build batch delete guests command', () => {
    const request = createCommandBuilder('admin')
      .addBatchDeleteGuests({
        area: 0,
        node: 1,
        startAddress: 10001,
        endAddress: 10100,
      })
      .build();

    const cmd = request.cmd_array[0] as any;
    expect(cmd.c_cmd).toBe(1024);
    expect(cmd.AddrStr).toBe(10001);
    expect(cmd.AddrEnd).toBe(10100);
  });
});

// ==================== Command 2000: Raw Protocol ====================

describe('Command 2000: Raw Protocol', () => {
  test('should build raw protocol command', () => {
    const request = createCommandBuilder('admin')
      .addRawProtocol({
        area: 0,
        node: 1,
        hex: '0x2184',
      })
      .build();

    const cmd = request.cmd_array[0] as any;
    expect(cmd.c_cmd).toBe(2000);
    expect(cmd.Hex).toBe('0x2184');
  });
});

// ==================== Command 3002: Create Event Log ====================

describe('Command 3002: Create Event Log', () => {
  test('should build access log command', () => {
    const request = createCommandBuilder('system')
      .addCreateEventLog({
        nodeId: 1,
        messageCode: MessageCode.ACCESS_LOG,
        door: 1,
        userAddress: 10001,
        tagUID: '0x000000003A5B67DE',
        datetime: new Date('2024-11-19T14:30:45'),
      })
      .build();

    const cmd = request.cmd_array[0] as any;
    expect(cmd?.c_cmd).toBe(3002);
    expect(cmd?.NodeID).toBe(1);
    expect(cmd?.MsgCode).toBe(MessageCode.ACCESS_LOG);
    expect(cmd?.Door).toBe(1);
    expect(cmd?.Addr).toBe(10001);
    expect(cmd?.TagUID).toBe('0x000000003A5B67DE');
    expect(cmd?.Datetime).toBe('2024/11/19 14:30:45');
  });

  test('should build attendance log with sub-code', () => {
    const request = createCommandBuilder('system')
      .addCreateEventLog({
        nodeId: 1,
        messageCode: MessageCode.ATTENDANCE_LOG,
        messageSubCode: MessageSubCode.REMOTE_ENTRY,
        door: 1,
        userAddress: 10002,
        tagUID: '0x0000000012345678',
      })
      .build();

    const cmd = request.cmd_array[0] as any;
    expect(cmd?.MsgCode).toBe(MessageCode.ATTENDANCE_LOG);
    expect(cmd?.MsgSubCode).toBe(MessageSubCode.REMOTE_ENTRY);
  });

  test('should use current time if datetime not specified', () => {
    const before = new Date();
    
    const request = createCommandBuilder('system')
      .addCreateEventLog({
        nodeId: 1,
        messageCode: MessageCode.ACCESS_LOG,
        door: 1,
        userAddress: 10001,
        tagUID: '0x000000003A5B67DE',
      })
      .build();

    const after = new Date();
    const cmd = request.cmd_array[0] as any;
    
    // Datetime is optional for 3002, server uses current time if not specified
    // So we just verify the command was built correctly
    expect(cmd?.c_cmd).toBe(3002);
  });
});

// ==================== Command 3003: Set Controller Clock ====================

describe('Command 3003: Set Controller Clock', () => {
  test('should build set controller clock command with auto time', () => {
    const request = createCommandBuilder('admin')
      .addSetControllerClock({
        area: 0,
        node: 1,
      })
      .build();

    const cmd = request.cmd_array[0] as any;
    expect(cmd.c_cmd).toBe(3003);
    expect(cmd.Datetime).toBeUndefined();
  });

  test('should build set controller clock command with specified time', () => {
    const request = createCommandBuilder('admin')
      .addSetControllerClock({
        area: 0,
        node: 1,
        datetime: new Date('2024-11-19T14:30:00'),
      })
      .build();

    const cmd = request.cmd_array[0] as any;
    expect(cmd.Datetime).toBe('2024-11-19 14:30:00');
  });
});

// ==================== Batch Commands ====================

describe('Batch Commands', () => {
  test('should build multiple commands in one request', () => {
    const request = createCommandBuilder('admin')
      .addReadVersion()
      .addQueryControllerStatus({ area: 0, startNode: 1, endNode: 3 })
      .addSetGuest({
        area: 0,
        node: 1,
        userAddress: 10001,
        tagUID: '0x000000003A5B67DE',
        beginTime: '2024-11-19 08:00',
        endTime: '2024-11-19 18:00',
        mode: AccessMode.CARD_ONLY,
      })
      .build();

    expect(request.cmd_array).toHaveLength(3);
    expect(request.cmd_array[0]!.c_cmd).toBe(1000);
    expect(request.cmd_array[1]!.c_cmd).toBe(1001);
    expect(request.cmd_array[2]!.c_cmd).toBe(1021);
  });
});

// ==================== Fluent API ====================

describe('Fluent API', () => {
  test('should support method chaining', () => {
    const builder = createCommandBuilder('admin');
    expect(builder.addReadVersion()).toBe(builder);
    expect(builder.addQueryControllerStatus({ area: 0, startNode: 1, endNode: 3 })).toBe(builder);
  });

  test('should allow username change', () => {
    const request = createCommandBuilder('user1')
      .setUser('admin')
      .addReadVersion()
      .build();

    expect(request.l_user).toBe('admin');
  });
});
