# SOYAL 701 JSON Command - Examples

This directory contains progressive examples demonstrating how to use the SOYAL 701 JSON Command Library.

## 📋 Prerequisites

- Bun runtime installed
- SOYAL 701Server (for real server examples)
- Basic understanding of TypeScript

## 🚀 Quick Start

### 1. Run Examples Without Server

All examples can run without a real server connection. They will output the command JSON:

```bash
# Run quick start
bun run examples/01-quick-start.ts

# Run guest management
bun run examples/02-guest-management.ts

# Run door control
bun run examples/03-door-control.ts

# Run event logging
bun run examples/04-event-logging.ts

# Run advanced workflow
bun run examples/05-advanced-workflow.ts
```

Or use npm scripts:

```bash
bun run example:quick
bun run example:guest
bun run example:door
bun run example:event
bun run example:advanced
```

### 2. Connect to Real Server

To connect to an actual 701Server:

1. **Copy the configuration template:**
   ```bash
   cp examples/config.example.ts examples/config.ts
   ```

2. **Edit `config.ts` with your server settings:**
   ```typescript
   export const SERVER_CONFIG = {
     host: '192.168.1.100',  // Your 701Server IP
     port: 621,
     debug: true,
   };
   ```

3. **Uncomment TCP client code in examples**

4. **Run the example:**
   ```bash
   bun run examples/02-guest-management.ts
   ```

## 📚 Examples Overview

### 01-quick-start.ts ⭐ **Start Here**
**Difficulty:** Beginner  
**Prerequisites:** None

The simplest introduction to the library. Shows how to:
- Build basic commands
- Use the fluent API
- View JSON output

**Key Concepts:**
- Command Builder
- Fluent API chaining
- JSON structure

```bash
bun run examples/01-quick-start.ts
```

---

### 02-guest-management.ts
**Difficulty:** Beginner  
**Prerequisites:** 01-quick-start.ts

Complete guest access control workflow:
- Add temporary guest (8 hours)
- Add guest with PIN requirement
- Add long-term guest
- Remove single guest
- Batch delete guests

**Key Concepts:**
- Guest management
- Access modes (card-only vs card+PIN)
- Time-based access
- Batch operations

```bash
bun run examples/02-guest-management.ts
```

**Use Cases:**
- Visitor management
- Temporary contractor access
- Event attendee access

---

### 03-door-control.ts
**Difficulty:** Beginner  
**Prerequisites:** 01-quick-start.ts

Remote door control operations:
- Open door for specific duration
- Close door immediately
- Emergency open multiple doors

**Key Concepts:**
- Remote I/O control
- Door relay points
- Emergency procedures

```bash
bun run examples/03-door-control.ts
```

**Use Cases:**
- Remote door operation
- Emergency evacuation
- Automated access control

---

### 04-event-logging.ts
**Difficulty:** Intermediate  
**Prerequisites:** 01-quick-start.ts

Create event records for tracking:
- Access logs (door entry/exit)
- Attendance logs (check in/out)
- Custom event codes

**Key Concepts:**
- Event logging
- Message codes
- Attendance tracking

```bash
bun run examples/04-event-logging.ts
```

**Use Cases:**
- Attendance tracking
- Access history
- Audit trails

---

### 05-advanced-workflow.ts
**Difficulty:** Advanced  
**Prerequisites:** All previous examples

Complete business workflows combining multiple operations:
- Visitor check-in (guest + event + door)
- Visitor check-out (event + cleanup)
- Emergency evacuation
- Daily cleanup tasks

**Key Concepts:**
- Multi-command workflows
- Real-world business processes
- Error handling
- TCP client integration

```bash
bun run examples/05-advanced-workflow.ts
```

**Use Cases:**
- Complete visitor management
- Emergency procedures
- Automated daily tasks

## 🔧 Configuration

### config.example.ts
Template configuration file with all available options.

### config.ts (Create this)
Your actual configuration (gitignored by default).

**Configuration Options:**
```typescript
{
  host: string,         // 701Server IP address
  port: number,         // Server port (default: 621)
  timeout: number,      // Connection timeout in ms
  debug: boolean,       // Enable debug logging
  username: string,     // Default username for commands
  testUser: {...},      // Test user configuration
  testController: {...} // Test controller configuration
}
```

## 🎯 Learning Path

**Recommended order:**

1. **Start with basics** → `01-quick-start.ts`
   - Understand command structure
   - Learn fluent API

2. **Guest management** → `02-guest-management.ts`
   - Add/remove guests
   - Time-based access
   - Access modes

3. **Door control** → `03-door-control.ts`
   - Remote operations
   - Emergency procedures

4. **Event tracking** → `04-event-logging.ts`
   - Log access events
   - Track attendance

5. **Complete workflows** → `05-advanced-workflow.ts`
   - Combine everything
   - Real-world scenarios

## ⚠️ Important Notes

### Command Codes Reference

| Code | Command | Description |
|------|---------|-------------|
| 1000 | Read Version | Get server version |
| 1001 | Query Status | Check controller status |
| 1004 | Remote I/O | Control doors/relays |
| 1021 | Set Guest | Add/update guest |
| 1022 | Delete Guest | Remove single guest |
| 1024 | Batch Delete | Remove multiple guests |
| 2000 | Raw Protocol | Send HEX commands |
| 3002 | Event Log | Create event record |
| 3003 | Set Clock | Sync controller clock |

### Access Modes

```typescript
AccessMode.CARD_ONLY = 0        // Card only
AccessMode.CARD_AND_PIN = 1      // Card + PIN required
AccessMode.PIN_ONLY = 2          // PIN only
```

### Message Codes

```typescript
MessageCode.ACCESS_LOG = 113     // Door access
MessageCode.ATTENDANCE_LOG = 114 // Attendance tracking

MessageSubCode.REMOTE_ENTRY = 11 // Check in
MessageSubCode.REMOTE_EXIT = 12  // Check out
```

## 🐛 Troubleshooting

### Connection Issues

**Problem:** "Failed to connect"
```
Solutions:
- Verify server IP and port
- Check network connectivity
- Ensure firewall allows port 621
- Verify 701Server is running
```

### Command Validation Errors

**Problem:** "Invalid [parameter]"
```
Solutions:
- Check parameter ranges (see docs/API.md)
- Verify HEX string format (must start with 0x)
- Validate datetime formats
- Ensure card UID is 16 hex chars
```

### Response Timeout

**Problem:** "Response timeout"
```
Solutions:
- Increase timeout in config
- Check server load
- Verify controller is online
- Test with simpler commands first
```

## 📖 Additional Resources

- **Main Documentation:** `../docs/README.md`
- **API Reference:** `../docs/API.md`
- **Quick Start Guide:** `../docs/QUICKSTART.md`
- **Project Summary:** `../docs/PROJECT_SUMMARY.md`

## 🧪 Running Tests

Verify the library works correctly:

```bash
# Run all tests
bun test

# Run tests in watch mode
bun run test:watch

# Run with coverage
bun run test:coverage
```

## 💡 Tips

1. **Always start with simple examples** - Don't jump to advanced workflows immediately
2. **Test without server first** - Verify your commands are correct before connecting
3. **Use debug mode** - Enable `debug: true` to see detailed logs
4. **Check response codes** - Verify `c_respcode` in responses (3=success with data, 4=confirmed)
5. **Handle errors properly** - Use try/catch blocks for production code

## 🤝 Need Help?

- Check the main documentation in `../docs/`
- Review API reference for parameter details
- Test with simpler examples first
- Verify server connectivity and configuration

## 📝 License

MIT License - See main project for details
