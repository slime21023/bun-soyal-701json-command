/**
 * Unit tests for TCP client module
 * Note: These are basic tests without actual TCP connections
 */

import { describe, test, expect } from 'bun:test';
import { TcpClient, createTcpClient } from '../src/tcp-client';

// ==================== Factory Function Tests ====================

describe('TCP Client Factory', () => {
  test('should create TCP client with default options', () => {
    const client = createTcpClient('192.168.1.100');
    expect(client).toBeInstanceOf(TcpClient);
  });

  test('should create TCP client with custom port', () => {
    const client = createTcpClient('192.168.1.100', 1234);
    expect(client).toBeInstanceOf(TcpClient);
  });

  test('should create TCP client with options', () => {
    const client = createTcpClient('192.168.1.100', 621, {
      debug: true,
      timeout: 10000,
    });
    expect(client).toBeInstanceOf(TcpClient);
  });
});

// ==================== Connection State Tests ====================

describe('TCP Client Connection State', () => {
  test('should start disconnected', () => {
    const client = createTcpClient('192.168.1.100');
    expect(client.isConnected()).toBe(false);
  });

  // Note: Actual connection tests would require a running server or mock
  // These tests verify the API surface without making real connections
});

// ==================== Constructor Tests ====================

describe('TCP Client Constructor', () => {
  test('should accept configuration object', () => {
    const client = new TcpClient({
      host: '192.168.1.100',
      port: 621,
      timeout: 30000,
      debug: false,
    });
    expect(client).toBeInstanceOf(TcpClient);
    expect(client.isConnected()).toBe(false);
  });

  test('should use default values', () => {
    const client = new TcpClient({
      host: '192.168.1.100',
    });
    expect(client).toBeInstanceOf(TcpClient);
  });
});

// ====================Note on Integration Tests ====================

/*
 * Full integration tests for TCP client would require:
 * 1. A running SOYAL 701Server instance
 * 2. Mock server implementation
 * 3. Network access in test environment
 * 
 * These tests verify the client can be instantiated correctly.
 * For real connection testing, run the examples with actual hardware.
 */
