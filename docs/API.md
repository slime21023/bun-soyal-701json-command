# API Reference

Complete API documentation for SOYAL 701 JSON Command Library.

## Table of Contents

- [Command Builder](#command-builder)
- [TCP Client](#tcp-client)
- [Validators](#validators)
- [Type Definitions](#type-definitions)

---

## Command Builder

### `createCommandBuilder(username?: string): CommandBuilder`

Creates a new command builder instance.

**Parameters:**
- `username` (optional): Username for authentication (default: 'admin')

**Returns:** `CommandBuilder` instance

**Example:**
```typescript
const builder = createCommandBuilder('admin');
```

### CommandBuilder Methods

#### `setUser(username: string): this`

Sets the username for authentication.

#### `addReadVersion(): this`

Adds command 1000: Read 701Server version.

**Example:**
```typescript
builder.addReadVersion();
```

#### `addQueryControllerStatus(options): this`

Adds command 1001: Query controller online status.

**Parameters:**
```typescript
{
  area: number;         // Area number
  startNode: number;    // Start node number
  endNode: number;      // End node number
}
```

**Example:**
```typescript
builder.addQueryControllerStatus({
  area: 0,
  startNode: 1,
  endNode: 5
});
```

#### `addRemoteIOControl(options): this`

Adds command 1004: Remote IO control.

**Parameters:**
```typescript
{
  area: number;         // Area number
  node: number;         // Node number
  outputPoint: number;  // Output point (e.g., 256 for door)
  state: 0 | 1;        // 0=close, 1=open
  value?: number;       // Duration in seconds (optional)
}
```

**Example:**
```typescript
builder.addRemoteIOControl({
  area: 0,
  node: 1,
  outputPoint: 256,
  state: 1,
  value: 3  // Open for 3 seconds
});
```

#### `addSetGuest(options): this`

Adds command 1021: Set guest access.

**Parameters:**
```typescript
{
  area: number;              // Area number
  node: number;              // Node number
  userAddress: number;       // User address (0-32767)
  tagUID: HexString;         // Card UID in HEX format
  beginTime: Date | string;  // Start time
  endTime: Date | string;    // End time
  pin?: number;              // PIN code (optional)
  mode?: AccessMode;         // Access mode (optional)
  floorPermission?: HexString; // Floor permission (optional)
  timeZone?: HexString;      // Time zone (optional)
}
```

**Example:**
```typescript
builder.addSetGuest({
  area: 0,
  node: 1,
  userAddress: 10001,
  tagUID: '0x000000003A5B67DE',
  beginTime: new Date('2024-11-19 08:00'),
  endTime: new Date('2024-11-19 18:00'),
  pin: 1234,
  mode: AccessMode.CARD_AND_PIN
});
```

#### `addDeleteGuest(options): this`

Adds command 1022: Delete guest.

**Parameters:**
```typescript
{
  area: number;         // Area number
  node: number;         // Node number
  userAddress: number;  // User address
}
```

#### `addBatchDeleteGuests(options): this`

Adds command 1024: Batch delete guests.

**Parameters:**
```typescript
{
  area: number;          // Area number
  node: number;          // Node number
  startAddress: number;  // Start address
  endAddress: number;    // End address
}
```

#### `addRawProtocol(options): this`

Adds command 2000: HEX raw protocol transmission.

**Parameters:**
```typescript
{
  area: number;      // Area number
  node: number;      // Node number
  hex: HexString;    // HEX data (e.g., '0x2184')
  format?: string;   // Format (optional, 'L' for long format)
}
```

**Example:**
```typescript
builder.addRawProtocol({
  area: 0,
  node: 1,
  hex: '0x2184'  // Control relay
});
```

#### `addCreateEventLog(options): this`

Adds command 3002: Create event log.

**Parameters:**
```typescript
{
  nodeId?: number;               // Node ID
  area?: number;                 // Area number
  node?: number;                 // Node number
  messageCode: MessageCode;      // Message code (108=Access, 114=Attendance)
  messageSubCode?: MessageSubCode; // Sub code (optional)
  door: number;                  // Door number
  userAddress: number;           // User address
  tagUID: HexString;             // Card UID
  datetime?: Date | string;      // Event time (optional)
}
```

**Example:**
```typescript
builder.addCreateEventLog({
  nodeId: 1,
  messageCode: MessageCode.ACCESS_LOG,
  door: 1,
  userAddress: 10001,
  tagUID: '0x000000003A5B67DE',
  datetime: new Date()
});
```

#### `addSetControllerClock(options): this`

Adds command 3003: Set controller clock.

**Parameters:**
```typescript
{
  area: number;              // Area number
  node: number;              // Node number
  datetime?: Date | string;  // Time to set (optional, uses server time if not specified)
}
```

#### `build(): JsonCommandRequest`

Builds the final JSON command request.

**Returns:** `JsonCommandRequest` object

**Throws:** Error if no commands added

#### `buildJSON(pretty?: boolean): string`

Builds and converts to JSON string.

**Parameters:**
- `pretty` (optional): Whether to format JSON (default: false)

**Returns:** JSON string

---

## TCP Client

### `createTcpClient(host: string, port?: number, options?: Partial<TcpClientOptions>): TcpClient`

Creates a new TCP client instance.

**Parameters:**
- `host`: 701Server IP address
- `port` (optional): Port number (default: 621)
- `options` (optional): Additional options

**TcpClientOptions:**
```typescript
{
  host: string;      // 701Server IP address
  port?: number;     // Port number (default: 621)
  timeout?: number;  // Connection timeout in ms (default: 30000)
  debug?: boolean;   // Enable debug logging (default: false)
}
```

**Example:**
```typescript
const client = createTcpClient('192.168.1.100', 621, {
  timeout: 30000,
  debug: true
});
```

### TcpClient Methods

#### `connect(): Promise<void>`

Connects to 701Server.

**Throws:** Error if already connected or connection fails

#### `disconnect(): void`

Disconnects from server.

#### `isConnected(): boolean`

Checks connection status.

**Returns:** `true` if connected, `false` otherwise

#### `sendCommand(request: JsonCommandRequest): Promise<JsonCommandResponse>`

Sends command and waits for response.

**Parameters:**
- `request`: JSON command request object

**Returns:** Promise<JsonCommandResponse>

**Throws:** Error if not connected or command fails

#### `sendCommandOnce(request: JsonCommandRequest): Promise<JsonCommandResponse>`

Sends command with automatic connection management.

**Parameters:**
- `request`: JSON command request object

**Returns:** Promise<JsonCommandResponse>

---

## Validators

### String Validators

#### `isValidHexString(hex: string): boolean`

Validates HEX string format (must start with '0x').

**Example:**
```typescript
isValidHexString('0x2184');  // true
isValidHexString('2184');    // false
```

#### `isValidTagUID(tagUid: string): boolean`

Validates card UID format (16 hex chars, 8 bytes).

**Example:**
```typescript
isValidTagUID('0x000000003A5B67DE');  // true
isValidTagUID('0xFA000000FE68AD96');  // true (face recognition)
```

#### `isValidGuestDateTime(datetime: string): boolean`

Validates guest datetime format (YYYY-MM-DD HH:MM).

#### `isValidEventDateTime(datetime: string): boolean`

Validates event datetime format (YYYY/MM/DD HH:MM:SS).

#### `isValidRtcDateTime(datetime: string): boolean`

Validates RTC datetime format (YYYY-MM-DD HH:MM:SS).

### Number Validators

#### `isValidUserAddress(addr: number): boolean`

Validates user address (0-32767).

#### `isValidNodeNumber(node: number): boolean`

Validates node number (1-255).

#### `isValidAreaNumber(area: number): boolean`

Validates area number (0-255).

#### `isValidDoorNumber(door: number): boolean`

Validates door number (1-255).

#### `isValidPin(pin: number): boolean`

Validates PIN code (0-9999).

### DateTimeHelper

#### `DateTimeHelper.toGuestDateTime(date: Date): string`

Formats date to guest datetime (YYYY-MM-DD HH:MM).

#### `DateTimeHelper.toEventDateTime(date: Date): string`

Formats date to event datetime (YYYY/MM/DD HH:MM:SS).

#### `DateTimeHelper.toRtcDateTime(date: Date): string`

Formats date to RTC datetime (YYYY-MM-DD HH:MM:SS).

#### `DateTimeHelper.parseGuestDateTime(datetime: string): Date`

Parses guest datetime string to Date object.

#### `DateTimeHelper.parseEventDateTime(datetime: string): Date`

Parses event datetime string to Date object.

#### `DateTimeHelper.parseRtcDateTime(datetime: string): Date`

Parses RTC datetime string to Date object.

---

## Type Definitions

### Enums

#### `ResponseCode`

```typescript
enum ResponseCode {
  SUCCESS_WITH_DATA = 3,    // Success with data
  SUCCESS_CONFIRMED = 4,    // Success confirmed
  FAILURE = 5,              // Failure
}
```

#### `AccessMode`

```typescript
enum AccessMode {
  UNRESTRICTED = 0,     // No restriction
  CARD_ONLY = 1,        // Card only
  CARD_AND_PIN = 2,     // Card + PIN
  CARD_OR_PIN = 3,      // Card or PIN
}
```

#### `MessageCode`

```typescript
enum MessageCode {
  ACCESS_LOG = 108,        // Access log
  ATTENDANCE_LOG = 114,    // Attendance log
}
```

#### `MessageSubCode`

```typescript
enum MessageSubCode {
  REMOTE_ENTRY = 1,      // Remote entry
  REMOTE_EXIT = 2,       // Remote exit
  CORRECTED_ENTRY = 3,   // Corrected entry
  CORRECTED_EXIT = 4,    // Corrected exit
}
```

#### `ControllerFamily`

Controller family codes (partial list):

```typescript
enum ControllerFamily {
  AR716E_TCP_V2 = 0x04,
  AR821E = 0x05,
  AR829E = 0x07,
  AR727H_V1 = 0x09,
  // ... see types.ts for complete list
}
```

### Type Aliases

#### `HexString`

```typescript
type HexString = `0x${string}`;
```

#### `GuestDateTime`

```typescript
type GuestDateTime = string;  // Format: YYYY-MM-DD HH:MM
```

#### `EventDateTime`

```typescript
type EventDateTime = string;  // Format: YYYY/MM/DD HH:MM:SS
```

#### `RtcDateTime`

```typescript
type RtcDateTime = string;  // Format: YYYY-MM-DD HH:MM:SS
```

---

## Quick Function Reference

### Quick Commands

```typescript
// Read version
buildReadVersionCommand(username: string): JsonCommandRequest

// Open door
buildOpenDoorCommand(username: string, area: number, node: number, door?: number, duration?: number): JsonCommandRequest

// Close door
buildCloseDoorCommand(username: string, area: number, node: number, door?: number): JsonCommandRequest

// Single command
buildSingleCommand(username: string, command: Command): JsonCommandRequest
```

### Quick TCP

```typescript
// Send command once
sendCommandOnce(host: string, request: JsonCommandRequest, port?: number): Promise<JsonCommandResponse>
```

---

## Error Handling

### ValidationError

Custom error class for validation failures.

```typescript
class ValidationError extends Error {
  constructor(message: string);
}
```

**Usage:**
```typescript
try {
  validateCommand(command);
} catch (error) {
  if (error instanceof ValidationError) {
    console.error('Validation failed:', error.message);
  }
}
```

---

## Examples

See the `examples/` folder for complete working examples:

- `basic-usage.ts` - Basic usage patterns
- `test-commands.ts` - All command tests
- `advanced-usage.ts` - Advanced utility classes

---

For more information, see the [README](../README.md) and [Quick Start Guide](QUICKSTART.md).
