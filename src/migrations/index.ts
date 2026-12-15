import * as migration_20261215_082626_initial from './20261215_082626_initial';

export const migrations = [
  {
    up: migration_20261215_082626_initial.up,
    down: migration_20261215_082626_initial.down,
    name: '20261215_082626_initial'
  },
];
