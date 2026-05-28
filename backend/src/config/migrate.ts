import fs from 'fs';
import path from 'path';
import { db } from './database';

async function runMigrations() {
  const migrationsDir = path.resolve(__dirname, '../../../database/migrations');
  const files = fs.readdirSync(migrationsDir).sort();

  console.log('Running migrations...');

  for (const file of files) {
    if (!file.endsWith('.sql')) continue;
    const filePath = path.join(migrationsDir, file);
    const sql = fs.readFileSync(filePath, 'utf-8');

    try {
      await db.query(sql);
      console.log(`  ✓ ${file}`);
    } catch (error) {
      console.error(`  ✗ ${file}:`, error);
      process.exit(1);
    }
  }

  console.log('All migrations completed successfully.');
  process.exit(0);
}

runMigrations();
