import { createApp } from './addon';
import { config } from './config';
import { logger } from './utils/logger';
createApp().listen(config.port, () => logger.info(`Arabic Catalog addon on ${config.publicUrl}/manifest.json`));
