import { readFileSync } from 'node:fs';
import Deck from './deck';

// Embed the reviewed HTML at export time. Vercel normalizes static .html paths.
export default function CourseShowcase() {
  return <Deck html={readFileSync('public/course-showcase.html', 'utf8')} />;
}
