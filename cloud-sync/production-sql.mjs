import {readFile} from 'node:fs/promises';

for (const file of ['schema.sql', 'rpc.sql']) {
  const source = await readFile(new URL(file, import.meta.url), 'utf8');
  const sql = source.replaceAll('wordrail_private', 'wordrail_production_private')
    .replaceAll('wordrail_store', 'wordrail_production_store')
    .replaceAll('wordrail_runtime', 'wordrail_production_runtime');
  process.stdout.write(sql + '\n');
}
