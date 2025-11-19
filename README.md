# [WIP] SOYAL 701 JSON Command Library

🔐 A type-safe SOYAL 701Server JSON command library built with TypeScript and Bun.js.

## ✨ Features

- 🎯 **Type Safe**: Complete TypeScript type definitions with intelligent code completion
- 🏗️ **Fluent API**: Intuitive command builder with method chaining
- ✅ **Data Validation**: Automatic parameter validation to prevent errors
- 🌐 **TCP Communication**: Built-in TCP client for 701Server communication
- 📦 **Zero Dependencies**: Based on Bun.js runtime, no external dependencies required
- 📚 **Complete Documentation**: Detailed API docs and usage examples

## 🚀 Quick Start

### Installation

```bash
bun install
```

### Basic Usage

```typescript
import { createCommandBuilder, createTcpClient } from 'bun-soyal-701json-command';

// 1. Build commands
const request = createCommandBuilder('admin')
  .addReadVersion()
  .addQueryControllerStatus({ area: 0, startNode: 1, endNode: 3 })
  .build();

console.log(JSON.stringify(request, null, 2));

// 2. Send commands (requires actual 701Server configuration)
const client = createTcpClient('192.168.1.100', 621);
await client.connect();
const response = await client.sendCommand(request);
console.log(response);
client.disconnect();
```

## 📖 Command Examples

### 1. Read Version (Command 1000)

```typescript
import { buildReadVersionCommand } from 'bun-soyal-701json-command';

const request = buildReadVersionCommand('admin');
// {"l_user":"admin","cmd_array":[{"c_cmd":1000}]}
```

### 2. Door Control (Command 1004)

```typescript
import { buildOpenDoorCommand } from 'bun-soyal-701json-command';

// Open door for 3 seconds
const request = buildOpenDoorCommand('operator', 0, 1, 256, 3);
```

### 3. Set Guest (Command 1021)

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

### 4. Create Event Log (Command 3002)

```typescript
import { createCommandBuilder, MessageCode } from 'bun-soyal-701json-command';

const request = createCommandBuilder('system')
  .addCreateEventLog({
    nodeId: 1,
    messageCode: MessageCode.ACCESS_LOG,
    door: 1,
    userAddress: 10001,
    tagUID: '0x000000003A5B67DE',
    datetime: new Date(),
  })
  .build();
```

### 5. Batch Commands

```typescript
import { createCommandBuilder } from 'bun-soyal-701json-command';

const request = createCommandBuilder('admin')
  .addReadVersion()
  .addQueryControllerStatus({ area: 0, startNode: 1, endNode: 5 })
  .addSetControllerClock({ area: 0, node: 1 })
  .build();
```

## 🔧 Supported Commands

| Command | Function | Method |
|---------|----------|--------|
| 1000 | Read Version | `addReadVersion()` |
| 1001 | Query Controller Status | `addQueryControllerStatus()` |
| 1004 | Remote IO Control | `addRemoteIOControl()` |
| 1021 | Set Guest | `addSetGuest()` |
| 1022 | Delete Guest | `addDeleteGuest()` |
| 1024 | Batch Delete Guests | `addBatchDeleteGuests()` |
| 2000 | HEX Raw Protocol | `addRawProtocol()` |
| 3002 | Create Event Log | `addCreateEventLog()` |
| 3003 | Set Controller Clock | `addSetControllerClock()` |

## 🛠️ API Documentation

### CommandBuilder

Command builder providing fluent API for building commands.

```typescript
const builder = createCommandBuilder('admin');
builder
  .addReadVersion()
  .addQueryControllerStatus({ ... })
  .build(); // Returns JsonCommandRequest
```

### TcpClient

TCP client for communicating with 701Server.

```typescript
const client = createTcpClient('192.168.1.100', 621, {
  timeout: 30000,
  debug: true,
});

await client.connect();
const response = await client.sendCommand(request);
client.disconnect();
```

### Validators

Data format validation functions.

```typescript
import {
  isValidHexString,
  isValidTagUID,
  isValidGuestDateTime,
  DateTimeHelper,
} from 'bun-soyal-701json-command';

// Validate HEX string
isValidHexString('0x2184'); // true

// Validate card UID
isValidTagUID('0x000000003A5B67DE'); // true

// DateTime formatting
DateTimeHelper.toGuestDateTime(new Date()); // "2024-11-19 10:30"
DateTimeHelper.toEventDateTime(new Date()); // "2024/11/19 10:30:45"
DateTimeHelper.toRtcDateTime(new Date());   // "2024-11-19 10:30:45"
```

## 📝 Run Examples

```bash
# Run basic usage example
bun run example:basic

# Run command tests
bun run example:test

# Or use short commands
bun dev      # Basic example
bun test     # Command tests
```

## 📂 Project Structure

```
bun-soyal-701json-command/
├── src/
│   ├── types.ts           # Type definitions
│   ├── validators.ts      # Data validation
│   ├── command-builder.ts # Command builder
│   ├── tcp-client.ts      # TCP client
│   └── index.ts           # Main entry
├── examples/
│   ├── basic-usage.ts     # Basic usage examples
│   └── test-commands.ts   # Command test tools
├── index.ts               # Library entry
├── package.json
└── README.md
```

## 🎯 Development Guide

### Type System

All commands and responses have complete TypeScript type definitions:

```typescript
import type {
  Command1000,
  Response1000,
  JsonCommandRequest,
  JsonCommandResponse,
} from 'bun-soyal-701json-command';
```

### Error Handling

```typescript
import { ValidationError } from 'bun-soyal-701json-command';

try {
  const request = createCommandBuilder('admin')
    .addSetGuest({ ... })
    .build();
} catch (error) {
  if (error instanceof ValidationError) {
    console.error('Validation error:', error.message);
  }
}
```

## 📋 Supported Controllers

Supports all SOYAL controller series, including:

- AR716E (TCP/IP)
- AR821E (LCD)
- AR829E
- AR727H
- AR401E
- And other E-series controllers

See `ControllerFamily` enum for details.

## 🔍 Technical Specifications

Developed based on official SOYAL documentation:

- SOYAL 701Server JSON Command Specification
- SOYAL TCP Protocol Format Specification
- 701Server Json Command 1V05
- 701Server Json Command 2000

## 📄 License

MIT License

## 🤝 Contributing

Issues and Pull Requests are welcome!

## 📚 Documentation

For detailed documentation, see the `docs` folder:

- [Quick Start Guide](docs/QUICKSTART.md)
- [API Reference](docs/API.md)
- [Examples](examples/)

---

**Note**: Make sure [Bun](https://bun.sh) runtime is installed before use.

```bash
# Install Bun
curl -fsSL https://bun.sh/install | bash
```
