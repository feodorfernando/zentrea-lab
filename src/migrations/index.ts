import * as migration_20261215_082626_initial from './20261215_082626_initial';
import * as migration_20261216_091446_story_sections from './20261216_091446_story_sections';

export const migrations = [
  {
    up: migration_20261215_082626_initial.up,
    down: migration_20261215_082626_initial.down,
    name: '20261215_082626_initial',
  },
  {
    up: migration_20261216_091446_story_sections.up,
    down: migration_20261216_091446_story_sections.down,
    name: '20261216_091446_story_sections'
  },
];
