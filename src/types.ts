/**
 * SOYAL 701Server JSON Command Types
 * Based on SOYAL 701Server JSON Command Specification
 */

// ==================== Basic Types ====================

/**
 * Response status codes
 */
export enum ResponseCode {
  /** Success with data */
  SUCCESS_WITH_DATA = 3,
  /** Success confirmed */
  SUCCESS_CONFIRMED = 4,
  /** Failure */
  FAILURE = 5,
}

/**
 * Access control modes
 */
export enum AccessMode {
  /** No restriction */
  UNRESTRICTED = 0,
  /** Card only */
  CARD_ONLY = 1,
  /** Card and PIN */
  CARD_AND_PIN = 2,
  /** Card or PIN */
  CARD_OR_PIN = 3,
}

/**
 * Event message codes
 */
export enum MessageCode {
  /** Access log */
  ACCESS_LOG = 108,
  /** Attendance log */
  ATTENDANCE_LOG = 114,
}

/**
 * Event sub-codes
 */
export enum MessageSubCode {
  /** Remote entry */
  REMOTE_ENTRY = 1,
  /** Remote exit */
  REMOTE_EXIT = 2,
  /** Corrected entry */
  CORRECTED_ENTRY = 3,
  /** Corrected exit */
  CORRECTED_EXIT = 4,
}

// ==================== Base Request Structures ====================

/**
 * Base command structure
 */
export interface BaseCommand {
  /** Command code */
  c_cmd: number;
  /** Area number (optional) */
  Area?: number;
  /** Node number (optional) */
  Node?: number;
}

/**
 * Base response structure
 */
export interface BaseResponse {
  /** Command code */
  c_cmd: number;
  /** Response code */
  c_resp: ResponseCode;
  /** Area number (optional) */
  Area?: number;
  /** Node number (optional) */
  Node?: number;
}

/**
 * Error response structure
 */
export interface ErrorResponse {
  /** Error message */
  resp_err: string;
}

// ==================== Command 1000: Read Version ====================

export interface Command1000 extends BaseCommand {
  c_cmd: 1000;
}

export interface Response1000 extends BaseResponse {
  c_cmd: 1000;
  /** 701Server version */
  ver: string;
}

// ==================== Command 1001: Query Controller Status ====================

export interface Command1001 extends BaseCommand {
  c_cmd: 1001;
  Area: number;
  /** Start node */
  "Start Node": number;
  /** End node */
  "End Node": number;
  /** Online status placeholder (response field) */
  Online: string;
  /** Controller code placeholder (response field) */
  CtlCode: string;
  /** Network family placeholder (response field) */
  NetFamily: string;
  /** Polling node placeholder (response field) */
  PollNode: string;
}

export interface Response1001 extends BaseResponse {
  c_cmd: 1001;
  Area: number;
  "Start Node": number;
  "End Node": number;
  /** Online status (Y/N) */
  Online: string;
  /** Controller family code */
  CtlCode: string;
  /** Network family code */
  NetFamily: string;
  /** Polling node information */
  PollNode: string;
}

// ==================== Command 1004: Remote IO Control ====================

export interface Command1004 extends BaseCommand {
  c_cmd: 1004;
  Area: number;
  Node: number;
  /** Output point */
  Pp: number;
  /** State (0=off, 1=on) */
  State: number;
  /** Value (optional, defaults to 1 second) */
  Value?: number;
}

export interface Response1004 extends BaseResponse {
  c_cmd: 1004;
}

// ==================== Command 1021: Set Guest ====================

export interface Command1021 extends BaseCommand {
  c_cmd: 1021;
  Area: number;
  Node: number;
  /** User address */
  Addr: number;
  /** Card UID (HEX string, e.g. "0x000000003A5B67DE") */
  TagUID: string;
  /** Begin datetime (format: "YYYY-MM-DD HH:MM") */
  Begin_dt: string;
  /** End datetime (format: "YYYY-MM-DD HH:MM") */
  End_dt: string;
  /** PIN code (optional) */
  PIN?: number;
  /** Access mode (optional) */
  Mode?: AccessMode;
  /** Floor permissions (optional, 8 Bytes HEX) */
  Floor?: string;
  /** Time zone mask (optional, 2 Bytes HEX) */
  Tz?: string;
}

export interface Response1021 extends BaseResponse {
  c_cmd: 1021;
}

// ==================== Command 1022: Delete Guest ====================

export interface Command1022 extends BaseCommand {
  c_cmd: 1022;
  Area: number;
  Node: number;
  /** User address */
  Addr: number;
}

export interface Response1022 extends BaseResponse {
  c_cmd: 1022;
}

// ==================== Command 1024: Batch Delete Guests ====================

export interface Command1024 extends BaseCommand {
  c_cmd: 1024;
  Area: number;
  Node: number;
  /** Start address */
  AddrStr: number;
  /** End address */
  AddrEnd: number;
}

export interface Response1024 extends BaseResponse {
  c_cmd: 1024;
}

// ==================== Command 2000: HEX Raw Protocol ====================

export interface Command2000 extends BaseCommand {
  c_cmd: 2000;
  Area: number;
  Node: number;
  /** HEX payload (e.g. "0x2184") */
  Hex: string;
  /** Format flag (optional, "L" indicates long format) */
  Format?: string;
}

export interface Response2000 extends BaseResponse {
  c_cmd: 2000;
  Area: number;
  Node: number;
  /** Returned HEX payload */
  Hex: string;
}

// ==================== Command 3002: Create Event Log ====================

export interface Command3002 extends BaseCommand {
  c_cmd: 3002;
  Area?: number;
  /** Node ID */
  NodeID?: number;
  Node?: number;
  /** Message code */
  MsgCode: MessageCode;
  /** Message sub code (optional) */
  MsgSubCode?: MessageSubCode;
  /** Door number */
  Door: number;
  /** User address */
  Addr: number;
  /** Card UID (HEX string) */
  TagUID: string;
  /** Event datetime (optional, format: "YYYY/MM/DD HH:MM:SS") */
  Datetime?: string;
}

export interface Response3002 extends BaseResponse {
  c_cmd: 3002;
  /** Event record index (available 701ServerSQL 10v4+) */
  REC_INDEX?: number;
}

// ==================== Command 3003: Set Controller Clock ====================

export interface Command3003 extends BaseCommand {
  c_cmd: 3003;
  Area: number;
  Node: number;
  /** Datetime (optional, format: "YYYY-MM-DD HH:MM:SS"; defaults to server time) */
  Datetime?: string;
}

export interface Response3003 extends BaseResponse {
  c_cmd: 3003;
}

// ==================== Command/Response Union Types ====================

/**
 * Union of all request command types
 */
export type Command =
  | Command1000
  | Command1001
  | Command1004
  | Command1021
  | Command1022
  | Command1024
  | Command2000
  | Command3002
  | Command3003;

/**
 * Union of all response types
 */
export type Response =
  | Response1000
  | Response1001
  | Response1004
  | Response1021
  | Response1022
  | Response1024
  | Response2000
  | Response3002
  | Response3003;

// ==================== JSON Packet Structures ====================

/**
 * JSON command request payload
 */
export interface JsonCommandRequest {
  /** Operator account */
  l_user: string;
  /** Command list */
  cmd_array: Command[];
}

/**
 * JSON command response payload
 */
export interface JsonCommandResponse {
  /** Response array */
  cmd_array: (Response | ErrorResponse)[];
}

// ==================== Controller Family Codes ====================

/**
 * Controller family codes (partial list)
 */
export enum ControllerFamily {
  AR701 = 0x00,
  AR704E = 0x01,
  AR716E_V1 = 0x02,
  AR716E_V2 = 0x03,
  AR716E_TCP_V2 = 0x04,
  AR821E = 0x05,
  AR821E_ELEVATOR = 0x06,
  AR829E = 0x07,
  AR821E_V2 = 0x08,
  AR727H_V1 = 0x09,
  AR_SERIES_A = 0x0a,
  AR727_747H_V3 = 0x0b,
  AR829E_V3 = 0x0c,
  AR716E18_V3 = 0x0d,
  AR401E = 0x0e,
  AR821E_V3 = 0x0f,
  AR821E_V1_ALT = 0x10,
  AR821E_V4 = 0x11,
  AR725E_V1 = 0x12,
  AR821E_V2_ALT = 0x13,
  AR_SERIES_B = 0x14,
  AR721E_V1 = 0x15,
  AR_SERIES_C = 0x16,
  RS485_MODBUS_RTU = 0x17,
  TCPIP_MODBUS_TCP = 0x18,
}

// ==================== Helper Types ====================

/**
 * HEX string type helper
 */
export type HexString = `0x${string}`;

/**
 * Guest datetime string (format: YYYY-MM-DD HH:MM)
 */
export type GuestDateTime = string;

/**
 * Event datetime string (format: YYYY/MM/DD HH:MM:SS)
 */
export type EventDateTime = string;

/**
 * RTC datetime string (format: YYYY-MM-DD HH:MM:SS)
 */
export type RtcDateTime = string;
