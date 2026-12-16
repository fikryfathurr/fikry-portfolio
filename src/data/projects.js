export const githubUsername = "fikryfathurr";
export const githubProfileUrl = `https://github.com/${githubUsername}`;
export const githubRepositoriesUrl = `${githubProfileUrl}?tab=repositories`;

export const projects = [
  { name: "nara-landing-web", language: "TypeScript", featured: true, homepage: "https://nara-landing-web.vercel.app", preview: { image: "/images/projects/nara-landing-web.png", illustrative: false } },
  { name: "nara-health-assistant", language: "JavaScript", featured: true, preview: { image: "/images/projects/nara-health-assistant.png", illustrative: false } },
  { name: "laundryflow-kiosk", language: "JavaScript", featured: true, preview: { image: "/images/projects/laundryflow-kiosk.png", illustrative: false } },
  { name: "pabrik-laravel", language: "Blade", featured: true, homepage: "", preview: { image: "/images/projects/pabrik-dashboard.jpeg", illustrative: false } },
  { name: "media_keyframe", language: "Python", featured: true, preview: { image: "/images/projects/keyframe-linux.svg", illustrative: true } },
  { name: "Downloader-Kitsu", language: "Python", featured: true, preview: { image: "/images/projects/downloader-kitsu.svg", illustrative: true } },
  { name: "snapbox-kios", language: "HTML", preview: { image: "/images/projects/snapbox-kiosk-screenshot.png", illustrative: false } },
  { name: "bengkelml-web", language: "HTML", featured: true, homepage: "https://bengkelml-web.vercel.app", preview: { image: "/images/projects/bengkelml-web.jpg", illustrative: false } },
  { name: "coffee-pos", language: "PHP", homepage: "https://coffee-pos-iota.vercel.app", preview: { image: "/images/projects/coffee-pos.svg", illustrative: true } },
  { name: "aqi-mapreduce", language: "HTML", homepage: "https://aqi-mapreduce.vercel.app", preview: { image: "/images/projects/aqi-mapreduce.svg", illustrative: true } },
  { name: "Wardrobe-prev", language: "HTML", homepage: "https://wardrobewebsite.vercel.app", preview: { image: "/images/projects/wardrobe-prev.svg", illustrative: true } },
  { name: "MapReduce-Transaksi-E-Commerce", language: "HTML", homepage: "https://mapreduce-transaksi-e-commerce.vercel.app", preview: { image: "/images/projects/mapreduce-ecommerce.jpg", illustrative: false } },
  { name: "wa-rag-assistent", language: "Python", preview: { image: "/images/projects/wa-rag-assistent.svg", illustrative: true } },
  { name: "springsecurity-app", language: "Java", preview: { image: "/images/projects/springsecurity-app.svg", illustrative: true } },
  { name: "fikryfathurr", language: "Other", preview: { image: "/images/projects/portfolio-site.svg", illustrative: true } },
].map((project) => ({
  ...project,
  url: `https://github.com/${githubUsername}/${project.name}`,
}));
