/**
 * SOYAL 701 TCP Client
 * Provides TCP connection and command transmission
 */

import type { JsonCommandRequest, JsonCommandResponse, ErrorResponse } from './types';

/**
 * TCP client configuration options
 */
export interface TcpClientOptions {
  /** 701Server IP address */
  host: string;
  /** 701Server port number (default: 621) */
  port?: number;
  /** Connection timeout in milliseconds (default: 30000) */
  timeout?: number;
  /** Enable debug logging */
  debug?: boolean;
}

/**
 * TCP client
 */
export class TcpClient {
  private host: string;
  private port: number;
  private timeout: number;
  private debug: boolean;
  private socket: any = null;

  constructor(options: TcpClientOptions) {
    this.host = options.host;
    this.port = options.port ?? 621;
    this.timeout = options.timeout ?? 30000;
    this.debug = options.debug ?? false;
  }

  /**
   * Connect to 701Server
   * @returns Promise<void>
   */
  async connect(): Promise<void> {
    if (this.socket) {
      throw new Error('Already connected');
    }

    this.log(`Connecting to ${this.host}:${this.port}...`);

    try {
      // Use Bun's native TCP support
      this.socket = await Bun.connect({
        hostname: this.host,
        port: this.port,
        socket: {
          data: () => {}, // Data handling in sendCommand
          open: (socket) => {
            this.log(`Connected to ${this.host}:${this.port}`);
          },
          close: () => {
            this.log('Connection closed');
            this.socket = null;
          },
          error: (socket, error) => {
            this.log(`Socket error: ${error}`);
          },
        },
      });
    } catch (error) {
      throw new Error(`Failed to connect: ${error}`);
    }
  }

  /**
   * Disconnect from server
   */
  disconnect(): void {
    if (this.socket) {
      this.socket.end();
      this.socket = null;
      this.log('Disconnected');
    }
  }

  /**
   * Check connection status
   * @returns true if connected
   */
  isConnected(): boolean {
    return this.socket !== null;
  }

  /**
   * Send command and wait for response
   * @param request JSON command request
   * @returns JSON command response
   */
  async sendCommand(request: JsonCommandRequest): Promise<JsonCommandResponse> {
    if (!this.socket) {
      throw new Error('Not connected. Call connect() first.');
    }

    const requestJson = JSON.stringify(request);
    this.log(`Sending: ${requestJson}`);

    try {
      // Send data
      this.socket.write(requestJson);

      // Wait for response
      const response = await this.receiveResponse();
      this.log(`Received: ${JSON.stringify(response)}`);

      return response;
    } catch (error) {
      throw new Error(`Failed to send command: ${error}`);
    }
  }

  /**
   * Send command with automatic connection management
   * @param request JSON command request
   * @returns JSON command response
   */
  async sendCommandOnce(request: JsonCommandRequest): Promise<JsonCommandResponse> {
    try {
      await this.connect();
      const response = await this.sendCommand(request);
      return response;
    } finally {
      this.disconnect();
    }
  }

  /**
   * Receive response data
   * @returns Promise<JsonCommandResponse>
   */
  private async receiveResponse(): Promise<JsonCommandResponse> {
    return new Promise((resolve, reject) => {
      let buffer = '';
      const timeoutId = setTimeout(() => {
        reject(new Error('Response timeout'));
      }, this.timeout);

      const dataHandler = (chunk: Buffer | string) => {
        buffer += chunk.toString();

        // Try to parse JSON
        try {
          const response = JSON.parse(buffer) as JsonCommandResponse | ErrorResponse;
          clearTimeout(timeoutId);

          // Check if error response
          if ('resp_err' in response) {
            reject(new Error(`Server error: ${response.resp_err}`));
            return;
          }

          resolve(response as JsonCommandResponse);
        } catch {
          // JSON not fully received, continue waiting
        }
      };

      // Set temporary data handler
      if (this.socket) {
        this.socket.data = dataHandler;
      }
    });
  }

  /**
   * Output debug log
   * @param message Log message
   */
  private log(message: string): void {
    if (this.debug) {
      console.log(`[TcpClient] ${message}`);
    }
  }
}

/**
 * Helper: create TCP client
 * @param host Server address
 * @param port Port number (default: 621)
 * @param options Additional options
 * @returns TCP client instance
 */
export function createTcpClient(
  host: string,
  port: number = 621,
  options?: Partial<TcpClientOptions>
): TcpClient {
  return new TcpClient({
    host,
    port,
    ...options,
  });
}

/**
 * Helper: send command once with automatic connection management
 * @param host Server address
 * @param request JSON command request
 * @param port Port number (default: 621)
 * @returns JSON command response
 */
export async function sendCommandOnce(
  host: string,
  request: JsonCommandRequest,
  port: number = 621
): Promise<JsonCommandResponse> {
  const client = new TcpClient({ host, port });
  return client.sendCommandOnce(request);
}
