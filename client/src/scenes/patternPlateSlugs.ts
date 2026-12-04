/**
 * The patterns that have a plate in `registry.ts`, without loading any drawing. Page metadata
 * ships with every page, so it checks this list instead of importing the registry and its art.
 * A test keeps the two in step.
 */
export const PATTERN_PLATE_SLUGS: ReadonlySet<string> = new Set([
  'factory-method', 'abstract-factory', 'builder', 'prototype', 'singleton',
  'adapter', 'bridge', 'composite', 'decorator', 'facade', 'flyweight', 'proxy',
  'chain-of-responsibility', 'command', 'interpreter', 'iterator', 'mediator', 'memento', 'observer', 'state',
  'strategy', 'template-method', 'visitor',
  'producer-consumer', 'mutex-monitor', 'semaphore', 'read-write-lock', 'thread-pool',
  'future-promise', 'event-loop-reactor', 'actor', 'barrier', 'double-checked-locking',
])
