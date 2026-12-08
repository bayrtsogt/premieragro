import * as migration_20261208_153306_initial from './20261208_153306_initial';
import * as migration_20261208_160742_blob_fields from './20261208_160742_blob_fields';
import * as migration_20261208_162630_admin_ux from './20261208_162630_admin_ux';
import * as migration_20261208_163014_page_links from './20261208_163014_page_links';

export const migrations = [
  {
    up: migration_20261208_153306_initial.up,
    down: migration_20261208_153306_initial.down,
    name: '20261208_153306_initial',
  },
  {
    up: migration_20261208_160742_blob_fields.up,
    down: migration_20261208_160742_blob_fields.down,
    name: '20261208_160742_blob_fields',
  },
  {
    up: migration_20261208_162630_admin_ux.up,
    down: migration_20261208_162630_admin_ux.down,
    name: '20261208_162630_admin_ux',
  },
  {
    up: migration_20261208_163014_page_links.up,
    down: migration_20261208_163014_page_links.down,
    name: '20261208_163014_page_links'
  },
];
