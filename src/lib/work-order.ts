// Keep the homepage and Works archive in the same intentional project order.
const workOrder = [
    "ai-resume-analyzer",
    "orbyte",
    "gemini-caption-generator",
    "geospatial-map-app",
    "smart-dustbin-iot",
];

const workRank = new Map(workOrder.map((slug, index) => [slug, index]));

export function sortWorks<T extends { data: { slug: string } }>(works: readonly T[]): T[] {
    return [...works].sort((a, b) => {
        const aSlug = a.data.slug;
        const bSlug = b.data.slug;
        const aRank = workRank.get(aSlug) ?? Number.MAX_SAFE_INTEGER;
        const bRank = workRank.get(bSlug) ?? Number.MAX_SAFE_INTEGER;

        // New projects without an explicit rank follow the known projects in a stable order.
        return aRank - bRank || (aSlug < bSlug ? -1 : aSlug > bSlug ? 1 : 0);
    });
}
