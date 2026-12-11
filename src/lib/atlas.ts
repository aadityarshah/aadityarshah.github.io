import { getCollection, type CollectionEntry } from 'astro:content';

export type AtlasContent = {
  questions: CollectionEntry<'questions'>[];
  investigations: CollectionEntry<'investigations'>[];
  posts: CollectionEntry<'posts'>[];
  trail: CollectionEntry<'trail'>[];
};

// How many entries count as "active now"; the rest are parked. Entries follow questions' featuredOrder.
export const ACTIVE_ENTRY_COUNT = 3;

export type QuestionEntry = {
  key: string;
  /** The first question leads (lowest featuredOrder); any others are shown beneath it as its prerequisites. */
  questions: CollectionEntry<'questions'>[];
};

/** Questions sharing a `group` merge into one entry, placed where the group's first question sits. */
export function questionEntries(questions: CollectionEntry<'questions'>[]): QuestionEntry[] {
  const entries: QuestionEntry[] = [];
  for (const question of questions) {
    const group = question.data.group;
    const key = group ? `group:${group}` : question.id;
    const existing = group ? entries.find((entry) => entry.key === key) : undefined;
    if (existing) existing.questions.push(question);
    else entries.push({ key, questions: [question] });
  }
  return entries;
}

/** Ids of questions inside an active entry. */
export function activeQuestionIds(questions: CollectionEntry<'questions'>[]): Set<string> {
  return new Set(questionEntries(questions).slice(0, ACTIVE_ENTRY_COUNT).flatMap((entry) => entry.questions.map((q) => q.id)));
}

export function entrySlug(entry: { id: string; data: { slug?: string } }): string {
  return entry.data.slug ?? entry.id.replace(/\.md$/, '');
}

export function topicSlug(topic: string): string {
  return topic.toLowerCase().trim().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function formatDate(date: Date, style: 'short' | 'long' = 'long'): string {
  return new Intl.DateTimeFormat('en-US', style === 'long'
    ? { year: 'numeric', month: 'long', day: 'numeric' }
    : { year: 'numeric', month: 'short' }).format(date);
}

export function readingTime(body = ''): string {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

export async function getAtlasContent(): Promise<AtlasContent> {
  const [allQuestions, investigations, allPosts, trail] = await Promise.all([
    getCollection('questions'), getCollection('investigations'), getCollection('posts'), getCollection('trail'),
  ]);
  const questions = allQuestions.filter((question) => !question.data.archived);
  const posts = allPosts.filter((post) => !post.data.draft);
  const questionIds = new Set(questions.map((entry) => entry.id));
  const investigationIds = new Set(investigations.map((entry) => entry.id));
  const postIds = new Set(posts.map((entry) => entrySlug(entry)));
  const assertReferences = (owner: string, values: string[], valid: Set<string>, type: string) => {
    for (const value of values) if (!valid.has(value)) throw new Error(`${owner} references missing ${type} "${value}".`);
  };
  for (const question of questions) {
    assertReferences(`Question ${question.id}`, question.data.relatedInvestigations, investigationIds, 'investigation');
    assertReferences(`Question ${question.id}`, question.data.relatedPosts, postIds, 'post');
  }
  for (const investigation of investigations) {
    assertReferences(`Investigation ${investigation.id}`, investigation.data.relatedQuestions, questionIds, 'question');
  }
  for (const post of posts) {
    assertReferences(`Post ${entrySlug(post)}`, post.data.relatedQuestions, questionIds, 'question');
    assertReferences(`Post ${entrySlug(post)}`, post.data.relatedInvestigations, investigationIds, 'investigation');
  }
  for (const entry of trail) {
    assertReferences(`Trail entry ${entry.id}`, entry.data.relatedQuestions, questionIds, 'question');
    assertReferences(`Trail entry ${entry.id}`, entry.data.relatedInvestigations, investigationIds, 'investigation');
    assertReferences(`Trail entry ${entry.id}`, entry.data.relatedPosts, postIds, 'post');
  }
  return {
    questions: questions.sort((a, b) => a.data.featuredOrder - b.data.featuredOrder),
    investigations: investigations.sort((a, b) => a.data.featuredOrder - b.data.featuredOrder),
    posts: posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime()),
    trail: trail.sort((a, b) => b.data.date.getTime() - a.data.date.getTime()),
  };
}
