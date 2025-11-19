# Quick Start Guide

## Installation

```bash
bun install
```

## Basic Usage

### 1. Build a command

```typescript
import { createCommandBuilder } from 'bun-soyal-701json-command';

const request = createCommandBuilder('admin')
  .addReadVersion()
  .build();

console.log(JSON.stringify(request, null, 2));
```

### 2. Manage guests

```typescript
import { createCommandBuilder, AccessMode } from 'bun-soyal-701json-command';

const request = createCommandBuilder('admin')
  .addSetGuest({
    area: 0,
    node: 1,
    userAddress: 10001,
    tagUID: '0x000000003A5B67DE',
    beginTime: new Date('2024-11-19 08:00'),
    endTime: new Date('2024-11-19 18:00'),
    pin: 1234,
    mode: AccessMode.CARD_AND_PIN,
  })
  .build();
```

### 3. Control doors

```typescript
import { buildOpenDoorCommand } from 'bun-soyal-701json-command';

// Open door for 3 seconds
const request = buildOpenDoorCommand('operator', 0, 1, 256, 3);
```

### 4. Send over TCP

```typescript
import { createTcpClient } from 'bun-soyal-701json-command';

const client = createTcpClient('192.168.1.100', 621);
await client.connect();
const response = await client.sendCommand(request);
console.log(response);
client.disconnect();

// or
const response = await client.sendCommandOnce(request);
```

## Running the examples

```bash
# Basic usage demo
bun run example:basic

# Command coverage tests
bun run example:test

# Shortcuts
bun dev
bun test
```

## Supported commands

| Command | Purpose | Builder method |
|---------|---------|----------------|
| 1000 | Read version | `addReadVersion()` |
| 1001 | Query controllers | `addQueryControllerStatus()` |
| 1004 | Remote IO | `addRemoteIOControl()` |
| 1021 | Create/modify guest | `addSetGuest()` |
| 1022 | Delete guest | `addDeleteGuest()` |
| 1024 | Delete guest range | `addBatchDeleteGuests()` |
| 2000 | Raw HEX payload | `addRawProtocol()` |
| 3002 | Create event log | `addCreateEventLog()` |
| 3003 | Set controller clock | `addSetControllerClock()` |

## Example flows

### Guest access flow

```typescript
const request = createCommandBuilder('admin')
  .addSetGuest({
    area: 0,
    node: 1,
    userAddress: 10001,
    tagUID: '0x000000003A5B67DE',
    beginTime: new Date(),
    endTime: new Date(Date.now() + 8 * 60 * 60 * 1000),
    pin: 1234,
    mode: AccessMode.CARD_AND_PIN,
  })
  .addCreateEventLog({
    nodeId: 1,
    messageCode: MessageCode.ACCESS_LOG,
    door: 1,
    userAddress: 10001,
    tagUID: '0x000000003A5B67DE',
  })
  .addRemoteIOControl({
    area: 0,
    node: 1,
    outputPoint: 256,
    state: 1,
    value: 5,
  })
  .build();
```

### Device monitoring

```typescript
const request = createCommandBuilder('monitor')
  .addReadVersion()
  .addQueryControllerStatus({ area: 0, startNode: 1, endNode: 5 })
  .addSetControllerClock({ area: 0, node: 1 })
  .build();
```

## Data formats

### HEX strings

```typescript
'0x2184'
'0x000000003A5B67DE'
'0xFA000000FE68AD96'
```

### Datetime strings

```typescript
'2024-11-19 08:00'      // Guest (YYYY-MM-DD HH:MM)
'2024/11/19 10:30:45'   // Event (YYYY/MM/DD HH:MM:SS)
'2024-11-19 10:30:00'   // RTC  (YYYY-MM-DD HH:MM:SS)
```

### Helpers

```typescript
import { DateTimeHelper } from 'bun-soyal-701json-command';

const now = new Date();
DateTimeHelper.toGuestDateTime(now);
DateTimeHelper.toEventDateTime(now);
DateTimeHelper.toRtcDateTime(now);
```

## Validation helpers

```typescript
import {
  isValidHexString,
  isValidTagUID,
  isValidUserAddress,
  ValidationError,
} from 'bun-soyal-701json-command';

if (!isValidTagUID('0x000000003A5B67DE')) {
  throw new Error('Invalid UID');
}

try {
  createCommandBuilder('admin').addSetGuest({ /* ... */ }).build();
} catch (error) {
  if (error instanceof ValidationError) {
    console.error('Validation error:', error.message);
  }
}
```

## Troubleshooting

### Connection issues

1. Verify IP/port settings
2. Confirm 701Server is running
3. Check firewall rules
4. Test connectivity (e.g. `ping 192.168.1.100`)

### Command failures

1. Check `l_user` permissions
2. Validate parameter ranges (nodes 1-255, addresses 0-32767)
3. Confirm JSON structure
4. Inspect server logs

### Data format errors

1. HEX strings must start with `0x`
2. Datetime strings must match expected formats
3. INT values are unquoted; strings must be quoted
4. Card UID must be 16 hex characters (8 bytes)

## Additional resources

- [README.md](../README.md)
- [examples/basic-usage.ts](../examples/basic-usage.ts)
- [examples/test-commands.ts](../examples/test-commands.ts)
- [examples/advanced-usage.ts](../examples/advanced-usage.ts)
