export interface Post {
  title: string;
  href: string;
  platform: string;
  readTime: string;
  year: string;
  tags: readonly string[];
  external?: boolean;
}

export const postTags = [
  { id: "llm", label: "LLM inference" },
  { id: "infra", label: "Cloud & infra" },
] as const;

export const posts: Post[] = [
  {
    title: "When Better GPU Throughput Makes Your Chat App Feel Slower",
    href: "https://medium.com/@s.suhail9849/when-better-gpu-throughput-makes-your-chat-app-feel-slower-7aa4d1ca6771",
    platform: "Medium",
    readTime: "2 min read",
    year: "2026",
    tags: ["llm", "infra"],
    external: true,
  },
  {
    title: "Where Does the Time Go Before an LLM’s First Token?",
    href: "https://medium.com/@s.suhail9849/where-does-the-time-go-before-an-llms-first-token-b6d178f71e6a",
    platform: "Medium",
    readTime: "2 min read",
    year: "2026",
    tags: ["llm"],
    external: true,
  },
  {
    title: "Faster container sandboxes with a prewarm pool",
    href: "https://medium.com/@s.suhail9849/faster-container-sandboxes-with-a-prewarm-pool-fdd725e7c22d",
    platform: "Medium",
    readTime: "3 min read",
    year: "2026",
    tags: ["infra"],
    external: true,
  },
];
