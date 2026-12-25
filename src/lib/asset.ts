/** Files in public/ need the folder of the site in front of them. CSS and index.html get it from Vite. */
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '')
