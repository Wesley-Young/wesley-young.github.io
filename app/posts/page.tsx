import Link from 'next/link';

import { formatMonthDay } from '../format-date';
import { getPosts } from './get-posts';

export const metadata = {
  title: "Young's Toy Box | 文章",
};

interface PostItem {
  route: string;
  frontMatter?: {
    title?: string;
    description?: string;
    date?: string;
  };
}

interface YearGroup {
  year: string;
  posts: PostItem[];
}

function groupPostsByYear(posts: PostItem[]): YearGroup[] {
  const groups = new Map<string, PostItem[]>();

  for (const post of posts) {
    const date = post.frontMatter?.date;
    const dateObj = date ? new Date(date) : null;
    const year = dateObj && !Number.isNaN(dateObj.getTime()) ? String(dateObj.getUTCFullYear()) : '其他';
    const list = groups.get(year);
    if (list) {
      list.push(post);
    } else {
      groups.set(year, [post]);
    }
  }

  return Array.from(groups, ([year, yearPosts]) => ({ year, posts: yearPosts }));
}

export default async function PostsPage() {
  const posts = await getPosts();
  const yearGroups = groupPostsByYear(posts);

  return (
    <div data-pagefind-ignore="all">
      <h1>文章</h1>
      <div className="posts-timeline not-prose">
        {yearGroups.map(({ year, posts: yearPosts }) => (
          <section key={year} className="timeline-year">
            <div className="timeline-year-header">
              <h2 className="timeline-year-title">{year}</h2>
            </div>
            <ol className="timeline-list">
              {yearPosts.map((post) => {
                const { title, description, date } = post.frontMatter ?? {};
                const dateObj = date ? new Date(date) : null;
                const validDate = dateObj && !Number.isNaN(dateObj.getTime()) ? dateObj : null;

                return (
                  <li key={post.route} className="timeline-item">
                    {validDate && (
                      <time className="timeline-date" dateTime={validDate.toISOString()}>
                        {formatMonthDay(validDate)}
                      </time>
                    )}
                    <div className="timeline-content">
                      <Link href={post.route} className="timeline-title">
                        {title}
                      </Link>
                      {description && <p className="timeline-description">{description}</p>}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
