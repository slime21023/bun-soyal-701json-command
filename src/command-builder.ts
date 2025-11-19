/**
 * SOYAL 701 JSON Command Builder
 * Provides fluent APIs for composing command payloads
 */

import type {
  Command,
  Command1000,
  Command1001,
  Command1004,
  Command1021,
  Command1022,
  Command1024,
  Command2000,
  Command3002,
  Command3003,
  JsonCommandRequest,
  AccessMode,
  MessageCode,
  MessageSubCode,
  HexString,
} from './types';
import { validateCommand, DateTimeHelper } from './validators';

/**
 * Command builder
 */
export class CommandBuilder {
  private commands: Command[] = [];
  private username: string = 'admin';

  /**
   * Set operator username
   * @param username Operator account
   * @returns This builder instance
   */
  setUser(username: string): this {
    this.username = username;
    return this;
  }

  /**
   * Add command 1000: read 701Server version
   * @returns This builder instance
   */
  addReadVersion(): this {
    const cmd: Command1000 = {
      c_cmd: 1000,
    };
    this.commands.push(cmd);
    return this;
  }

  /**
   * Add command 1001: query controller online status
   * @param options Query options
   * @returns This builder instance
   */
  addQueryControllerStatus(options: {
    area: number;
    startNode: number;
    endNode: number;
  }): this {
    const cmd: Command1001 = {
      c_cmd: 1001,
      Area: options.area,
      'Start Node': options.startNode,
      'End Node': options.endNode,
      Online: '',
      CtlCode: '',
      NetFamily: '',
      PollNode: '',
    };
    validateCommand(cmd);
    this.commands.push(cmd);
    return this;
  }

  /**
   * Add command 1004: remote IO control
   * @param options Control options
   * @returns This builder instance
   */
  addRemoteIOControl(options: {
    area: number;
    node: number;
    outputPoint: number;
    state: 0 | 1;
    value?: number;
  }): this {
    const cmd: Command1004 = {
      c_cmd: 1004,
      Area: options.area,
      Node: options.node,
      Pp: options.outputPoint,
      State: options.state,
      Value: options.value,
    };
    validateCommand(cmd);
    this.commands.push(cmd);
    return this;
  }

  /**
   * Add command 1021: create/update guest profile
   * @param options Guest options
   * @returns This builder instance
   */
  addSetGuest(options: {
    area: number;
    node: number;
    userAddress: number;
    tagUID: HexString;
    beginTime: Date | string;
    endTime: Date | string;
    pin?: number;
    mode?: AccessMode;
    floorPermission?: HexString;
    timeZone?: HexString;
  }): this {
    const cmd: Command1021 = {
      c_cmd: 1021,
      Area: options.area,
      Node: options.node,
      Addr: options.userAddress,
      TagUID: options.tagUID,
      Begin_dt:
        typeof options.beginTime === 'string'
          ? options.beginTime
          : DateTimeHelper.toGuestDateTime(options.beginTime),
      End_dt:
        typeof options.endTime === 'string'
          ? options.endTime
          : DateTimeHelper.toGuestDateTime(options.endTime),
      PIN: options.pin,
      Mode: options.mode,
      Floor: options.floorPermission,
      Tz: options.timeZone,
    };
    validateCommand(cmd);
    this.commands.push(cmd);
    return this;
  }

  /**
   * Add command 1022: delete guest
   * @param options Delete options
   * @returns This builder instance
   */
  addDeleteGuest(options: {
    area: number;
    node: number;
    userAddress: number;
  }): this {
    const cmd: Command1022 = {
      c_cmd: 1022,
      Area: options.area,
      Node: options.node,
      Addr: options.userAddress,
    };
    validateCommand(cmd);
    this.commands.push(cmd);
    return this;
  }

  /**
   * Add command 1024: batch delete guests
   * @param options Delete options
   * @returns This builder instance
   */
  addBatchDeleteGuests(options: {
    area: number;
    node: number;
    startAddress: number;
    endAddress: number;
  }): this {
    const cmd: Command1024 = {
      c_cmd: 1024,
      Area: options.area,
      Node: options.node,
      AddrStr: options.startAddress,
      AddrEnd: options.endAddress,
    };
    validateCommand(cmd);
    this.commands.push(cmd);
    return this;
  }

  /**
   * Add command 2000: low-level HEX protocol payload
   * @param options Transmission options
   * @returns This builder instance
   */
  addRawProtocol(options: {
    area: number;
    node: number;
    hex: HexString;
    format?: string;
  }): this {
    const cmd: Command2000 = {
      c_cmd: 2000,
      Area: options.area,
      Node: options.node,
      Hex: options.hex,
      Format: options.format,
    };
    validateCommand(cmd);
    this.commands.push(cmd);
    return this;
  }

  /**
   * Add command 3002: create event log
   * @param options Event options
   * @returns This builder instance
   */
  addCreateEventLog(options: {
    nodeId?: number;
    area?: number;
    node?: number;
    messageCode: MessageCode;
    messageSubCode?: MessageSubCode;
    door: number;
    userAddress: number;
    tagUID: HexString;
    datetime?: Date | string;
  }): this {
    const cmd: Command3002 = {
      c_cmd: 3002,
      NodeID: options.nodeId,
      Area: options.area,
      Node: options.node,
      MsgCode: options.messageCode,
      MsgSubCode: options.messageSubCode,
      Door: options.door,
      Addr: options.userAddress,
      TagUID: options.tagUID,
      Datetime: options.datetime
        ? typeof options.datetime === 'string'
          ? options.datetime
          : DateTimeHelper.toEventDateTime(options.datetime)
        : undefined,
    };
    validateCommand(cmd);
    this.commands.push(cmd);
    return this;
  }

  /**
   * Add command 3003: synchronize controller clock
   * @param options Clock options
   * @returns This builder instance
   */
  addSetControllerClock(options: {
    area: number;
    node: number;
    datetime?: Date | string;
  }): this {
    const cmd: Command3003 = {
      c_cmd: 3003,
      Area: options.area,
      Node: options.node,
      Datetime: options.datetime
        ? typeof options.datetime === 'string'
          ? options.datetime
          : DateTimeHelper.toRtcDateTime(options.datetime)
        : undefined,
    };
    validateCommand(cmd);
    this.commands.push(cmd);
    return this;
  }

  /**
   * Add custom command payload
   * @param command Command object
   * @returns This builder instance
   */
  addCustomCommand(command: Command): this {
    validateCommand(command);
    this.commands.push(command);
    return this;
  }

  /**
   * Clear all queued commands
   * @returns This builder instance
   */
  clear(): this {
    this.commands = [];
    return this;
  }

  /**
   * Get command count
   * @returns Number of queued commands
   */
  getCommandCount(): number {
    return this.commands.length;
  }

  /**
   * Build final JSON request payload
   * @returns Request payload
   */
  build(): JsonCommandRequest {
    if (this.commands.length === 0) {
      throw new Error('No commands added to builder');
    }

    return {
      l_user: this.username,
      cmd_array: [...this.commands],
    };
  }

  /**
   * Build request and stringify to JSON
   * @param pretty Pretty-print response when true
   * @returns JSON string
   */
  buildJSON(pretty: boolean = false): string {
    const request = this.build();
    return JSON.stringify(request, null, pretty ? 2 : 0);
  }
}

/**
 * Helper: create builder with optional username
 * @param username Operator username
 */
export function createCommandBuilder(username?: string): CommandBuilder {
  const builder = new CommandBuilder();
  if (username) {
    builder.setUser(username);
  }
  return builder;
}

/**
 * Helper: wrap single command into payload
 */
export function buildSingleCommand(username: string, command: Command): JsonCommandRequest {
  return {
    l_user: username,
    cmd_array: [command],
  };
}

/**
 * Helper: build read-version command
 */
export function buildReadVersionCommand(username: string = 'admin'): JsonCommandRequest {
  return buildSingleCommand(username, { c_cmd: 1000 });
}

/**
 * Helper: open-door command
 */
export function buildOpenDoorCommand(
  username: string,
  area: number,
  node: number,
  door: number = 256,
  duration: number = 1
): JsonCommandRequest {
  return buildSingleCommand(username, {
    c_cmd: 1004,
    Area: area,
    Node: node,
    Pp: door,
    State: 1,
    Value: duration,
  });
}

/**
 * Helper: close-door command
 */
export function buildCloseDoorCommand(
  username: string,
  area: number,
  node: number,
  door: number = 256
): JsonCommandRequest {
  return buildSingleCommand(username, {
    c_cmd: 1004,
    Area: area,
    Node: node,
    Pp: door,
    State: 0,
  });
}
