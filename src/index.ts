/**
 * SOYAL 701 JSON Command Library
 * 
 * A TypeScript/Bun.js toolkit for SOYAL 701Server JSON commands.
 * Provides type-safe command building, validation, and TCP communication.
 * 
 * @packageDocumentation
 */

// Export all type definitions
export * from './types';

// Export validators
export * from './validators';

// Export command builder
export * from './command-builder';

// Export TCP client
export * from './tcp-client';

// Default export with key classes and factories
import { CommandBuilder, createCommandBuilder } from './command-builder';
import { TcpClient, createTcpClient } from './tcp-client';
import * as Types from './types';
import * as Validators from './validators';

export default {
  // Classes
  CommandBuilder,
  TcpClient,
  
  // Factory functions
  createCommandBuilder,
  createTcpClient,
  
  // Namespaces
  Types,
  Validators,
};
