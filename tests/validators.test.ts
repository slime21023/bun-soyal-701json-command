/**
 * Unit tests for validators module
 */

import { describe, test, expect } from 'bun:test';
import {
  isValidHexString,
  isValidGuestDateTime,
  isValidEventDateTime,
  isValidRtcDateTime,
  isValidUserAddress,
  isValidNodeNumber,
  isValidAreaNumber,
  isValidDoorNumber,
  isValidPin,
  formatHexString,
  isValidTagUID,
  isValidFloorPermission,
  isValidTimeZone,
  DateTimeHelper,
  ValidationError,
  validateCommand,
} from '../src/validators';

// ==================== HEX String Validation ====================

describe('HEX String Validation', () => {
  test('should validate correct HEX strings', () => {
    expect(isValidHexString('0x2184')).toBe(true);
    expect(isValidHexString('0xABCDEF')).toBe(true);
    expect(isValidHexString('0x000000003A5B67DE')).toBe(true);
  });

  test('should reject invalid HEX strings', () => {
    expect(isValidHexString('2184')).toBe(false);
    expect(isValidHexString('0xGHIJ')).toBe(false);
    expect(isValidHexString('abc')).toBe(false);
    expect(isValidHexString('')).toBe(false);
  });

  test('should format HEX strings correctly', () => {
    expect(formatHexString('2184')).toBe('0x2184');
    expect(formatHexString('0x2184')).toBe('0x2184');
    expect(formatHexString('abcdef')).toBe('0xABCDEF');
  });
});

// ==================== DateTime Validation ====================

describe('DateTime Validation', () => {
  test('should validate guest datetime format', () => {
    expect(isValidGuestDateTime('2024-11-19 08:00')).toBe(true);
    expect(isValidGuestDateTime('2024-12-31 23:59')).toBe(true);
  });

  test('should reject invalid guest datetime', () => {
    expect(isValidGuestDateTime('2024/11/19 08:00')).toBe(false);
    expect(isValidGuestDateTime('2024-11-19 08:00:00')).toBe(false);
    expect(isValidGuestDateTime('invalid')).toBe(false);
  });

  test('should validate event datetime format', () => {
    expect(isValidEventDateTime('2024/11/19 08:00:00')).toBe(true);
    expect(isValidEventDateTime('2024/12/31 23:59:59')).toBe(true);
  });

  test('should reject invalid event datetime', () => {
    expect(isValidEventDateTime('2024-11-19 08:00:00')).toBe(false);
    expect(isValidEventDateTime('2024/11/19 08:00')).toBe(false);
  });

  test('should validate RTC datetime format', () => {
    expect(isValidRtcDateTime('2024-11-19 08:00:00')).toBe(true);
    expect(isValidRtcDateTime('2024-12-31 23:59:59')).toBe(true);
  });

  test('should reject invalid RTC datetime', () => {
    expect(isValidRtcDateTime('2024/11/19 08:00:00')).toBe(false);
    expect(isValidRtcDateTime('2024-11-19 08:00')).toBe(false);
  });
});

// ==================== Number Range Validation ====================

describe('Number Range Validation', () => {
  test('should validate user addresses', () => {
    expect(isValidUserAddress(0)).toBe(true);
    expect(isValidUserAddress(10001)).toBe(true);
    expect(isValidUserAddress(32767)).toBe(true);
    expect(isValidUserAddress(-1)).toBe(false);
    expect(isValidUserAddress(32768)).toBe(false);
    expect(isValidUserAddress(1.5)).toBe(false);
  });

  test('should validate node numbers', () => {
    expect(isValidNodeNumber(1)).toBe(true);
    expect(isValidNodeNumber(128)).toBe(true);
    expect(isValidNodeNumber(255)).toBe(true);
    expect(isValidNodeNumber(0)).toBe(false);
    expect(isValidNodeNumber(256)).toBe(false);
  });

  test('should validate area numbers', () => {
    expect(isValidAreaNumber(0)).toBe(true);
    expect(isValidAreaNumber(128)).toBe(true);
    expect(isValidAreaNumber(255)).toBe(true);
    expect(isValidAreaNumber(-1)).toBe(false);
    expect(isValidAreaNumber(256)).toBe(false);
  });

  test('should validate door numbers', () => {
    expect(isValidDoorNumber(1)).toBe(true);
    expect(isValidDoorNumber(128)).toBe(true);
    expect(isValidDoorNumber(255)).toBe(true);
    expect(isValidDoorNumber(0)).toBe(false);
    expect(isValidDoorNumber(256)).toBe(false);
  });

  test('should validate PIN codes', () => {
    expect(isValidPin(0)).toBe(true);
    expect(isValidPin(1234)).toBe(true);
    expect(isValidPin(9999)).toBe(true);
    expect(isValidPin(-1)).toBe(false);
    expect(isValidPin(10000)).toBe(false);
  });
});

// ==================== Card UID Validation ====================

describe('Card UID Validation', () => {
  test('should validate standard card UIDs', () => {
    expect(isValidTagUID('0x000000003A5B67DE')).toBe(true);
    expect(isValidTagUID('0x0000000012345678')).toBe(true);
  });

  test('should validate face recognition UIDs', () => {
    expect(isValidTagUID('0xFA00000012345678')).toBe(true);
  });

  test('should reject invalid card UIDs', () => {
    expect(isValidTagUID('0x12345')).toBe(false);
    expect(isValidTagUID('0x00000000123456789ABC')).toBe(false);
    expect(isValidTagUID('invalid')).toBe(false);
  });
});

// ==================== Floor Permission Validation ====================

describe('Floor Permission Validation', () => {
  test('should validate floor permissions', () => {
    expect(isValidFloorPermission('0x0000000000000003')).toBe(true);
    expect(isValidFloorPermission('0xFFFFFFFFFFFFFFFF')).toBe(true);
  });

  test('should reject invalid floor permissions', () => {
    expect(isValidFloorPermission('0x0003')).toBe(false);
    expect(isValidFloorPermission('invalid')).toBe(false);
  });
});

// ==================== Time Zone Validation ====================

describe('Time Zone Validation', () => {
  test('should validate time zones', () => {
    expect(isValidTimeZone('0x0101')).toBe(true);
    expect(isValidTimeZone('0xFFFF')).toBe(true);
  });

  test('should reject invalid time zones', () => {
    expect(isValidTimeZone('0x01')).toBe(false);
    expect(isValidTimeZone('0x010101')).toBe(false);
  });
});

// ==================== DateTimeHelper Tests ====================

describe('DateTimeHelper', () => {
  const testDate = new Date('2024-11-19T14:30:45');

  test('should format to guest datetime', () => {
    const result = DateTimeHelper.toGuestDateTime(testDate);
    expect(result).toBe('2024-11-19 14:30');
    expect(isValidGuestDateTime(result)).toBe(true);
  });

  test('should format to event datetime', () => {
    const result = DateTimeHelper.toEventDateTime(testDate);
    expect(result).toBe('2024/11/19 14:30:45');
    expect(isValidEventDateTime(result)).toBe(true);
  });

  test('should format to RTC datetime', () => {
    const result = DateTimeHelper.toRtcDateTime(testDate);
    expect(result).toBe('2024-11-19 14:30:45');
    expect(isValidRtcDateTime(result)).toBe(true);
  });

  test('should parse guest datetime', () => {
    const result = DateTimeHelper.parseGuestDateTime('2024-11-19 14:30');
    expect(result.getFullYear()).toBe(2024);
    expect(result.getMonth()).toBe(10); // November is 10
    expect(result.getDate()).toBe(19);
    expect(result.getHours()).toBe(14);
    expect(result.getMinutes()).toBe(30);
  });

  test('should parse event datetime', () => {
    const result = DateTimeHelper.parseEventDateTime('2024/11/19 14:30:45');
    expect(result.getFullYear()).toBe(2024);
    expect(result.getMonth()).toBe(10);
    expect(result.getDate()).toBe(19);
    expect(result.getHours()).toBe(14);
    expect(result.getMinutes()).toBe(30);
    expect(result.getSeconds()).toBe(45);
  });

  test('should parse RTC datetime', () => {
    const result = DateTimeHelper.parseRtcDateTime('2024-11-19 14:30:45');
    expect(result.getFullYear()).toBe(2024);
    expect(result.getMonth()).toBe(10);
    expect(result.getDate()).toBe(19);
    expect(result.getHours()).toBe(14);
    expect(result.getMinutes()).toBe(30);
    expect(result.getSeconds()).toBe(45);
  });

  test('should throw on invalid datetime format', () => {
    expect(() => DateTimeHelper.parseGuestDateTime('invalid')).toThrow(ValidationError);
  });
});

// ==================== Command Validation ====================

describe('Command Validation', () => {
  test('should validate basic command structure', () => {
    const validCommand = { c_cmd: 1000 };
    expect(() => validateCommand(validCommand)).not.toThrow();
  });

  test('should reject invalid command structure', () => {
    expect(() => validateCommand(null)).toThrow(ValidationError);
    expect(() => validateCommand({})).toThrow(ValidationError);
    expect(() => validateCommand({ c_cmd: 'invalid' })).toThrow(ValidationError);
  });

  test('should validate command 1021 (set guest)', () => {
    const validCmd = {
      c_cmd: 1021,
      Area: 0,
      Node: 1,
      Addr: 10001,
      TagUID: '0x000000003A5B67DE',
      Begin_dt: '2024-11-19 08:00',
      End_dt: '2024-11-19 18:00',
    };
    expect(() => validateCommand(validCmd)).not.toThrow();
  });

  test('should reject invalid command 1021', () => {
    const invalidCmd = {
      c_cmd: 1021,
      Area: 0,
      Node: 1,
      Addr: 99999, // Invalid: exceeds 32767
      TagUID: '0x12345', // Invalid: wrong length
      Begin_dt: '2024-11-19 08:00',
      End_dt: '2024-11-19 18:00',
    };
    expect(() => validateCommand(invalidCmd)).toThrow(ValidationError);
  });

  test('should validate Area and Node if present', () => {
    const invalidArea = { c_cmd: 1000, Area: 999 };
    expect(() => validateCommand(invalidArea)).toThrow(ValidationError);

    const invalidNode = { c_cmd: 1000, Node: 999 };
    expect(() => validateCommand(invalidNode)).toThrow(ValidationError);
  });
});
