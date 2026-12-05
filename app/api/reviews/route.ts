import { getChatGPTUser } from '../../chatgpt-auth';
import { querySeedReviews } from '../../../lib/reviews-data';

export const dynamic = 'force-dynamic';
const subjects: Record<string, Set<string>> = {
  customer: new Set(['atal-setu','fehmarnbelt','salesforce-tower','brenner','laguardia','elizabeth-line','bharatmala','jamnagar-refinery','gift-city']),
  employee: new Set(['lt','vinci','webuild','clark','skanska','bechtel']),
};
function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: {'Cache-Control':'private, no-store','Vary':'Cookie'} });
}
function validSubject(kind: string, subject: string) {
  return Object.hasOwn(subjects, kind) && subjects[kind].has(subject);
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
  const seeded = querySeedReviews(kind as 'customer' | 'employee', subject, page, size);
  return json({...seeded, myReview:null, signedIn:Boolean(user), page, size});
}
