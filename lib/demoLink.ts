// The product demo is a separate pre-built app copied into public/showcase
// (see scripts/update-showcase.sh), so links to it are plain <a> tags, not <Link>.
export const DEMO_URL = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/showcase/`;
