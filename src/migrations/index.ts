import * as migration_20261208_153306_initial from './20261208_153306_initial';
import * as migration_20261208_160742_blob_fields from './20261208_160742_blob_fields';

export const migrations = [
  {
    up: migration_20261208_153306_initial.up,
    down: migration_20261208_153306_initial.down,
    name: '20261208_153306_initial',
  },
  {
    up: migration_20261208_160742_blob_fields.up,
    down: migration_20261208_160742_blob_fields.down,
    name: '20261208_160742_blob_fields'
  },
];
