// Boost X entry for make.fun bounty boost-x-daily-20261219-2000
// Play code: makefun-toucan-abacus-laurel

export const playCode = "makefun-toucan-abacus-laurel";
export const xAccount = "@kale_zyy";

export const posts = [
  {
    topic: "CodeSpring / Sebastian Volkis",
    original: "https://x.com/makefunai/status/2134494021510918246",
    quote: "https://x.com/kale_zyy/status/2134528334134677751",
    likedOriginal: true,
  },
  {
    topic: "Rego in JavaScript bounty",
    original: "https://x.com/makefunai/status/2134494354144416125",
    quote: "https://x.com/kale_zyy/status/2134528699336904815",
    likedOriginal: true,
  },
  {
    topic: "Tiny Harvest / Simon Grimm",
    original: "https://x.com/makefunai/status/2134386836470653401",
    quote: "https://x.com/kale_zyy/status/2134529090053177773",
    likedOriginal: true,
  },
  {
    topic: "Tiny Harvest agent bounty",
    original: "https://x.com/makefunai/status/2134387151068676250",
    quote: "https://x.com/kale_zyy/status/2134529455427354965",
    likedOriginal: true,
  },
] as const;

if (posts.length !== 4) {
  throw new Error("Expected exactly four quote posts");
}

for (const post of posts) {
  if (!post.likedOriginal) throw new Error(`Original not liked: ${post.original}`);
  console.log(`${post.topic}: ${post.quote} (${playCode})`);
}
