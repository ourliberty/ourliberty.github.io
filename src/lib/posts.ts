import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeKatex from "rehype-katex";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";

// 카테고리 목록: 주소(slug) → 화면에 보이는 기호
// 기호는 '저술 주체'를 뜻한다 (왼쪽부터):
//   diary  ∴ — 100% 내가 쓴 글 (나의 사유로 내린 결론)
//   review ∂ — 일부 AI의 도움을 받아 쓴 글 (부분적으로만 나의 저술)
//   study  Σ — 완전히 AI가 쓴 글 (기계가 합산·생성)
// (∃ '존재한다'는 상단 내비게이션의 소개(about) 링크에서 사용)
export const CATEGORIES = {
  diary: "∴",
  review: "∂",
  study: "Σ",
} as const;

export type CategorySlug = keyof typeof CATEGORIES;

// 각 카테고리의 하위 분류: slug → 화면에 보이는 이름
export const SUBCATEGORIES: Record<CategorySlug, Record<string, string>> = {
  // 모든 카테고리를 하위 분류 없이 하나로 통일
  diary: {},
  review: {},
  study: {},
};

// 카테고리별 공지(저술 주체 안내) — 카테고리 페이지 상단에 영어로 표시
// 왼쪽부터: diary(∴) 100% 내 글 / review(∂) 일부 AI 도움 / study(Σ) 완전히 AI 작성
export const CATEGORY_NOTICES: Record<CategorySlug, string> = {
  diary: "Written entirely by me.",
  review: "Written by me, with some help from AI.",
  study: "Written entirely by AI.",
};

export interface PostMeta {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: CategorySlug;
  subcategory?: string; // 해당 category의 하위 분류 slug (SUBCATEGORIES 참고)
  keywords: string[];
  youtube?: string; // 있으면 글에 유튜브 플레이어를 넣음 (영상 ID 또는 링크)
  private?: boolean; // true면 사이트 어디에도 노출되지 않음 (빌드에서 제외)
}

export interface Post extends PostMeta {
  contentHtml: string;
}

const postsDirectory = path.join(process.cwd(), "src/data/posts");

function readPostFile(fileName: string): { meta: PostMeta; content: string } {
  const slug = fileName.replace(/\.md$/, "");
  const fullPath = path.join(postsDirectory, fileName);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  const category = (data.category ?? "diary") as CategorySlug;
  if (!(category in CATEGORIES)) {
    throw new Error(
      `"${fileName}"의 category는 diary / review / study 중 하나여야 합니다. (현재: ${data.category})`,
    );
  }

  const subcategory =
    data.subcategory !== undefined ? String(data.subcategory) : undefined;
  if (subcategory && !(subcategory in SUBCATEGORIES[category])) {
    throw new Error(
      `"${fileName}"의 subcategory는 ${Object.keys(SUBCATEGORIES[category]).join(" / ")} 중 하나여야 합니다. (현재: ${subcategory})`,
    );
  }

  return {
    meta: {
      slug,
      title: data.title ?? slug,
      excerpt: data.excerpt ?? "",
      date: String(data.date ?? ""),
      category,
      subcategory,
      keywords: data.keywords ?? [],
      youtube: data.youtube ? String(data.youtube) : undefined,
      private: data.private === true,
    },
    content,
  };
}

/** 모든 글의 메타데이터를 최신순으로 */
export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs
    .readdirSync(postsDirectory)
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => readPostFile(fileName).meta)
    .filter((post) => !post.private) // 비공개 글은 목록에서 제외
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** 특정 카테고리의 글만 */
export function getPostsByCategory(category: CategorySlug): PostMeta[] {
  return getAllPosts().filter((post) => post.category === category);
}

/** 특정 카테고리의 특정 하위 분류 글만 */
export function getPostsBySubcategory(
  category: CategorySlug,
  sub: string,
): PostMeta[] {
  return getAllPosts().filter(
    (post) => post.category === category && post.subcategory === sub,
  );
}

/** 해당 slug의 공개된 글이 존재하는지 (비공개 글은 없는 것으로 취급) */
export function postExists(slug: string): boolean {
  return getAllPosts().some((post) => post.slug === slug);
}

/** 글 한 편의 전체 내용 (마크다운 → HTML 변환 포함) */
export async function getPost(slug: string): Promise<Post> {
  const { meta, content } = readPostFile(`${slug}.md`);

  const processed = await unified()
    .use(remarkParse)
    .use(remarkGfm, { singleTilde: false }) // 단일 ~ 는 취소선 아님 (20~30% 같은 범위 표기 보호)
    .use(remarkMath) // $...$ / $$...$$ 수식 문법 인식
    .use(remarkRehype, { allowDangerousHtml: true }) // 본문 내 HTML(iframe 등) 통과
    .use(rehypeRaw) // 통과된 HTML을 실제 노드로 파싱 (영상·PDF 임베드용)
    .use(rehypeKatex) // 수식을 KaTeX로 렌더링
    .use(rehypeHighlight)
    .use(rehypeStringify)
    .process(content);

  return { ...meta, contentHtml: processed.toString() };
}
