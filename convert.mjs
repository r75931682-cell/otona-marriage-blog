import { readFileSync, writeFileSync, unlinkSync } from 'fs';
import { join } from 'path';

const base = 'C:/Users/yahho/projects/otona-marriage-blog';

const posts = [
  {
    src: join(base, 'wp-content/posts/bachelor-date-40s-women.md'),
    dest: join(base, 'src/content/blog/bachelor-date-40s-women.md'),
    description: 'バチェラーデートが気になるアラフォー・40代女性向けに、実体験を交えて審査通過のコツや出会いのポイントを解説します。',
  },
  {
    src: join(base, 'wp-content/posts/bachelor-date-invitation-code.md'),
    dest: join(base, 'src/content/blog/bachelor-date-invitation-code.md'),
    description: 'バチェラーデートのお得な招待コードを使った登録方法と、審査に通るためのポイントをマッチングアプリ10種以上の経験者が解説します。',
  },
];

for (const post of posts) {
  let content = readFileSync(post.src, 'utf8');
  const title = content.match(/title: (.+)/)[1];
  const date = content.match(/date: (.+)/)[1];
  const newFront = `---\ntitle: ${title}\ndescription: "${post.description}"\npubDate: ${date}\n---`;
  content = content.replace(/---[\s\S]*?---/, newFront);
  writeFileSync(post.dest, content, 'utf8');
  console.log('変換完了:', post.dest);
}

console.log('全記事の変換完了！');
