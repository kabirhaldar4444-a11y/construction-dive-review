import { getChatGPTUser } from '../../chatgpt-auth';

export const dynamic = 'force-dynamic';
const subjects: Record<string, Set<string>> = {
  customer: new Set(['atal-setu','fehmarnbelt','salesforce-tower','brenner','laguardia','elizabeth-line']),
  employee: new Set(['lt','vinci','webuild','clark','skanska','bechtel']),
};
const columns = 'id, kind, subject, rating, display_name AS displayName, body, updated_at AS updatedAt';
function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: {'Cache-Control':'private, no-store','Vary':'Cookie'} });
}
function validSubject(kind: string, subject: string) {
  return Object.hasOwn(subjects, kind) && subjects[kind].has(subject);
}
async function getD1(): Promise<D1Database | null> {
  try {
    const specifier = 'cloudflare:workers';
    const mod = await import(/* webpackIgnore: true */ specifier);
    return (mod as { env?: { DB?: D1Database } }).env?.DB ?? null;
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const kind = params.get('kind') || 'customer';
  const subject = params.get('subject') || '';
  if (!Object.hasOwn(subjects, kind) || (subject && !validSubject(kind, subject))) return json({error:'Unknown review category.'},400);
  const page = Number(params.get('page') || 1);
  if (!Number.isSafeInteger(page) || page < 1 || page > 100000) return json({error:'Invalid page.'},400);
  const user = await getChatGPTUser();
  const size = 8;
  const db = await getD1();
  if (!db) {
    return json({total:0, average:null, items:[], myReview:null, signedIn:Boolean(user), page, size});
  }
  const where = subject ? 'kind = ? AND subject = ?' : 'kind = ?';
  const args = subject ? [kind, subject] : [kind];
  const statements = [
    db.prepare('SELECT COUNT(*) AS total, ROUND(AVG(rating),1) AS average FROM reviews WHERE '+where).bind(...args),
    db.prepare('SELECT '+columns+', author_id = ? AS mine FROM reviews WHERE '+where+' ORDER BY updated_at DESC, id DESC LIMIT ? OFFSET ?').bind(user?.userId || '', ...args, size, (page-1)*size)
  ];
  if(subject && user) statements.push(db.prepare('SELECT '+columns+' FROM reviews WHERE author_id=? AND kind=? AND subject=?').bind(user.userId,kind,subject));
  const results = await db.batch<Record<string, unknown>>(statements);
  const summary = results[0].results[0];
  return json({...summary, items:results[1].results, myReview:results[2]?.results[0] || null, signedIn:Boolean(user), page, size});
}
