/**
 * SOYAL 701 JSON Command Validators
 * Provides data format validation functions
 */

import type { HexString, GuestDateTime, EventDateTime, RtcDateTime } from './types';

/**
 * Validate HEX string format
 * @param hex HEX string
 * @returns Whether valid
 */
export function isValidHexString(hex: string): hex is HexString {
  return /^0x[0-9A-Fa-f]+$/.test(hex);
}

/**
 * Validate guest datetime format (YYYY-MM-DD HH:MM)
 * @param datetime Datetime string
 * @returns Whether valid
 */
export function isValidGuestDateTime(datetime: string): datetime is GuestDateTime {
  return /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(datetime);
}

/**
 * Validate event datetime format (YYYY/MM/DD HH:MM:SS)
 * @param datetime Datetime string
 * @returns Whether valid
 */
export function isValidEventDateTime(datetime: string): datetime is EventDateTime {
  return /^\d{4}\/\d{2}\/\d{2} \d{2}:\d{2}:\d{2}$/.test(datetime);
}

/**
 * Validate RTC datetime format (YYYY-MM-DD HH:MM:SS)
 * @param datetime Datetime string
 * @returns Whether valid
 */
export function isValidRtcDateTime(datetime: string): datetime is RtcDateTime {
  return /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(datetime);
}

/**
 * Validate user address range
 * @param addr User address
 * @returns Whether valid
 */
export function isValidUserAddress(addr: number): boolean {
  return Number.isInteger(addr) && addr >= 0 && addr <= 32767;
}

/**
 * Validate node number range
 * @param node Node number
 * @returns Whether valid
 */
export function isValidNodeNumber(node: number): boolean {
  return Number.isInteger(node) && node >= 1 && node <= 255;
}

/**
 * Validate area number range
 * @param area Area number
 * @returns Whether valid
 */
export function isValidAreaNumber(area: number): boolean {
  return Number.isInteger(area) && area >= 0 && area <= 255;
}

/**
 * Validate door number range
 * @param door Door number
 * @returns Whether valid
 */
export function isValidDoorNumber(door: number): boolean {
  return Number.isInteger(door) && door >= 1 && door <= 255;
}

/**
 * Validate PIN code range
 * @param pin PIN code
 * @returns Whether valid
 */
export function isValidPin(pin: number): boolean {
  return Number.isInteger(pin) && pin >= 0 && pin <= 9999;
}

/**
 * Format HEX string (ensure 0x prefix)
 * @param hex Input HEX string
 * @returns Formatted HEX string
 */
export function formatHexString(hex: string): HexString {
  if (hex.startsWith('0x') || hex.startsWith('0X')) {
    // Keep lowercase 'x' prefix, uppercase hex digits
    return `0x${hex.slice(2).toUpperCase()}` as HexString;
  }
  return `0x${hex.toUpperCase()}` as HexString;
}

/**
 * Validate card UID format
 * @param tagUid Card UID
 * @returns Whether valid
 */
export function isValidTagUID(tagUid: string): boolean {
  if (!isValidHexString(tagUid)) {
    return false;
  }
  
  // Remove 0x prefix and check length
  const hexPart = tagUid.slice(2);
  
  // Standard card: 8 bytes (16 hex chars)
  // Face recognition: starts with FA, 7 bytes (14 hex chars + FA prefix = 16 total)
  return hexPart.length === 16;
}

/**
 * Validate floor permission format (8 Bytes HEX)
 * @param floor Floor permission string
 * @returns Whether valid
 */
export function isValidFloorPermission(floor: string): boolean {
  if (!isValidHexString(floor)) {
    return false;
  }
  
  const hexPart = floor.slice(2);
  return hexPart.length === 16; // 8 bytes = 16 hex chars
}

/**
 * Validate time zone format (2 Bytes HEX)
 * @param tz Time zone string
 * @returns Whether valid
 */
export function isValidTimeZone(tz: string): boolean {
  if (!isValidHexString(tz)) {
    return false;
  }
  
  const hexPart = tz.slice(2);
  return hexPart.length === 4; // 2 bytes = 4 hex chars
}

/**
 * DateTime helper utility class
 */
export class DateTimeHelper {
  /**
   * Format to guest datetime
   * @param date Date object
   * @returns Formatted string (YYYY-MM-DD HH:MM)
   */
  static toGuestDateTime(date: Date): GuestDateTime {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  }
  
  /**
   * Format to event datetime
   * @param date Date object
   * @returns Formatted string (YYYY/MM/DD HH:MM:SS)
   */
  static toEventDateTime(date: Date): EventDateTime {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    
    return `${year}/${month}/${day} ${hours}:${minutes}:${seconds}`;
  }
  
  /**
   * Format to RTC datetime
   * @param date Date object
   * @returns Formatted string (YYYY-MM-DD HH:MM:SS)
   */
  static toRtcDateTime(date: Date): RtcDateTime {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  }
  
  /**
   * Parse guest datetime
   * @param datetime Datetime string
   * @returns Date object
   */
  static parseGuestDateTime(datetime: GuestDateTime): Date {
    const parts = datetime.split(' ');
    if (parts.length !== 2) throw new ValidationError('Invalid datetime format');
    
    const datePart = parts[0]!;
    const timePart = parts[1]!;
    const dateValues = datePart.split('-').map(Number);
    const timeValues = timePart.split(':').map(Number);
    
    if (dateValues.length !== 3 || timeValues.length !== 2) {
      throw new ValidationError('Invalid datetime format');
    }
    
    const year = dateValues[0]!;
    const month = dateValues[1]!;
    const day = dateValues[2]!;
    const hours = timeValues[0]!;
    const minutes = timeValues[1]!;
    
    return new Date(year, month - 1, day, hours, minutes);
  }
  
  /**
   * Parse event datetime
   * @param datetime Datetime string
   * @returns Date object
   */
  static parseEventDateTime(datetime: EventDateTime): Date {
    const parts = datetime.split(' ');
    if (parts.length !== 2) throw new ValidationError('Invalid datetime format');
    
    const datePart = parts[0]!;
    const timePart = parts[1]!;
    const dateValues = datePart.split('/').map(Number);
    const timeValues = timePart.split(':').map(Number);
    
    if (dateValues.length !== 3 || timeValues.length !== 3) {
      throw new ValidationError('Invalid datetime format');
    }
    
    const year = dateValues[0]!;
    const month = dateValues[1]!;
    const day = dateValues[2]!;
    const hours = timeValues[0]!;
    const minutes = timeValues[1]!;
    const seconds = timeValues[2]!;
    
    return new Date(year, month - 1, day, hours, minutes, seconds);
  }
  
  /**
   * Parse RTC datetime
   * @param datetime Datetime string
   * @returns Date object
   */
  static parseRtcDateTime(datetime: RtcDateTime): Date {
    const parts = datetime.split(' ');
    if (parts.length !== 2) throw new ValidationError('Invalid datetime format');
    
    const datePart = parts[0]!;
    const timePart = parts[1]!;
    const dateValues = datePart.split('-').map(Number);
    const timeValues = timePart.split(':').map(Number);
    
    if (dateValues.length !== 3 || timeValues.length !== 3) {
      throw new ValidationError('Invalid datetime format');
    }
    
    const year = dateValues[0]!;
    const month = dateValues[1]!;
    const day = dateValues[2]!;
    const hours = timeValues[0]!;
    const minutes = timeValues[1]!;
    const seconds = timeValues[2]!;
    
    return new Date(year, month - 1, day, hours, minutes, seconds);
  }
}

/**
 * Validation error class
 */
export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

/**
 * Validate command object
 * @param command Command object
 * @throws {ValidationError} Throws error on validation failure
 */
export function validateCommand(command: any): void {
  if (!command || typeof command !== 'object') {
    throw new ValidationError('Command must be an object');
  }
  
  if (!command.c_cmd || !Number.isInteger(command.c_cmd)) {
    throw new ValidationError('Command must have a valid c_cmd (integer)');
  }
  
  // Validate Area (if present)
  if (command.Area !== undefined && !isValidAreaNumber(command.Area)) {
    throw new ValidationError(`Invalid Area: ${command.Area}`);
  }
  
  // Validate Node (if present)
  if (command.Node !== undefined && !isValidNodeNumber(command.Node)) {
    throw new ValidationError(`Invalid Node: ${command.Node}`);
  }
  
  // Perform command-specific validation based on type
  switch (command.c_cmd) {
    case 1021: // Set guest
      validateCommand1021(command);
      break;
    case 1022: // Delete guest
      validateCommand1022(command);
      break;
    case 1024: // Batch delete guests
      validateCommand1024(command);
      break;
    case 2000: // HEX protocol transmission
      validateCommand2000(command);
      break;
    case 3002: // Create event log
      validateCommand3002(command);
      break;
    case 3003: // Set controller clock
      validateCommand3003(command);
      break;
  }
}

function validateCommand1021(command: any): void {
  if (!isValidUserAddress(command.Addr)) {
    throw new ValidationError(`Invalid Addr: ${command.Addr}`);
  }
  
  if (!command.TagUID || !isValidTagUID(command.TagUID)) {
    throw new ValidationError(`Invalid TagUID: ${command.TagUID}`);
  }
  
  if (!isValidGuestDateTime(command.Begin_dt)) {
    throw new ValidationError(`Invalid Begin_dt: ${command.Begin_dt}`);
  }
  
  if (!isValidGuestDateTime(command.End_dt)) {
    throw new ValidationError(`Invalid End_dt: ${command.End_dt}`);
  }
  
  if (command.PIN !== undefined && !isValidPin(command.PIN)) {
    throw new ValidationError(`Invalid PIN: ${command.PIN}`);
  }
  
  if (command.Floor !== undefined && !isValidFloorPermission(command.Floor)) {
    throw new ValidationError(`Invalid Floor: ${command.Floor}`);
  }
  
  if (command.Tz !== undefined && !isValidTimeZone(command.Tz)) {
    throw new ValidationError(`Invalid Tz: ${command.Tz}`);
  }
}

function validateCommand1022(command: any): void {
  if (!isValidUserAddress(command.Addr)) {
    throw new ValidationError(`Invalid Addr: ${command.Addr}`);
  }
}

function validateCommand1024(command: any): void {
  if (!isValidUserAddress(command.AddrStr)) {
    throw new ValidationError(`Invalid AddrStr: ${command.AddrStr}`);
  }
  
  if (!isValidUserAddress(command.AddrEnd)) {
    throw new ValidationError(`Invalid AddrEnd: ${command.AddrEnd}`);
  }
  
  if (command.AddrStr >= command.AddrEnd) {
    throw new ValidationError('AddrStr must be less than AddrEnd');
  }
}

function validateCommand2000(command: any): void {
  if (!command.Hex || !isValidHexString(command.Hex)) {
    throw new ValidationError(`Invalid Hex: ${command.Hex}`);
  }
}

function validateCommand3002(command: any): void {
  if (!isValidDoorNumber(command.Door)) {
    throw new ValidationError(`Invalid Door: ${command.Door}`);
  }
  
  if (!isValidUserAddress(command.Addr)) {
    throw new ValidationError(`Invalid Addr: ${command.Addr}`);
  }
  
  if (!command.TagUID || !isValidTagUID(command.TagUID)) {
    throw new ValidationError(`Invalid TagUID: ${command.TagUID}`);
  }
  
  if (command.Datetime && !isValidEventDateTime(command.Datetime)) {
    throw new ValidationError(`Invalid Datetime: ${command.Datetime}`);
  }
}

function validateCommand3003(command: any): void {
  if (command.Datetime && !isValidRtcDateTime(command.Datetime)) {
    throw new ValidationError(`Invalid Datetime: ${command.Datetime}`);
  }
}
