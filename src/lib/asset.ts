/** Prefix a public-folder path with the deploy base (e.g. "/kavkaz-energy/" on GitHub Pages). */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
