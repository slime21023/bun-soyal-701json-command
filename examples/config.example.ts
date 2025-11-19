/**
 * Configuration Template for SOYAL 701 Examples
 * 
 * Copy this file to `config.ts` and update with your actual 701Server settings.
 */

export const SERVER_CONFIG = {
  /**
   * 701Server IP address
   * Replace with your actual 701Server address
   */
  host: '192.168.1.100',

  /**
   * 701Server port (default: 621)
   */
  port: 621,

  /**
   * Connection timeout in milliseconds
   */
  timeout: 30000,

  /**
   * Enable debug logging
   */
  debug: true,

  /**
   * Default username for commands
   */
  username: 'admin',

  /**
   * Test user configuration
   */
  testUser: {
    address: 10001,
    cardUID: '0x000000003A5B67DE',
    pin: 1234,
  },

  /**
   * Test controller configuration
   */
  testController: {
    area: 0,
    node: 1,
    door: 1,
  },
};

export type ServerConfig = typeof SERVER_CONFIG;
