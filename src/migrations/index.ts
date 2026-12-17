import * as migration_20261215_082626_initial from './20261215_082626_initial';
import * as migration_20261216_091446_story_sections from './20261216_091446_story_sections';
import * as migration_20261217_123938_atos_products_insights_partners from './20261217_123938_atos_products_insights_partners';
import * as migration_20261217_150109_remove_insights from './20261217_150109_remove_insights';

export const migrations = [
  {
    up: migration_20261215_082626_initial.up,
    down: migration_20261215_082626_initial.down,
    name: '20261215_082626_initial',
  },
  {
    up: migration_20261216_091446_story_sections.up,
    down: migration_20261216_091446_story_sections.down,
    name: '20261216_091446_story_sections',
  },
  {
    up: migration_20261217_123938_atos_products_insights_partners.up,
    down: migration_20261217_123938_atos_products_insights_partners.down,
    name: '20261217_123938_atos_products_insights_partners',
  },
  {
    up: migration_20261217_150109_remove_insights.up,
    down: migration_20261217_150109_remove_insights.down,
    name: '20261217_150109_remove_insights'
  },
];
