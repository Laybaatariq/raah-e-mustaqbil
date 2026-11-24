import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url));
const serviceDir = path.join(here, '..', 'src', 'services');
const frontendDir = path.join(here, '..', '..', 'frontend', 'src', 'services');
const files = ['careerScoring.js', 'answerKeys.js'];
const header =
  '// GENERATED from backend/src/services. Do not edit this copy. Run "npm run sync:scoring" in backend.\n';

for (const file of files) {
  const text = fs.readFileSync(path.join(serviceDir, file), 'utf8');
  fs.writeFileSync(path.join(frontendDir, file), header + text);
  console.log(`synced ${file} -> frontend/src/services/`);
}