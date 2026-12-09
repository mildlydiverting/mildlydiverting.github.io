import fs from 'node:fs';

// Project images live in src/images/, named after the project's slug
// (e.g. reading-list.webp). This finds one if it's there; if not, the card
// shows a plain 16:9 placeholder instead.
const IMAGE_TYPES = ['avif', 'webp', 'jpg', 'png'];

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy('src/css');
  eleventyConfig.addPassthroughCopy('src/js');
  eleventyConfig.addPassthroughCopy('src/images');

  eleventyConfig.addFilter('projectImage', (slug) => {
    const type = IMAGE_TYPES.find((ext) => fs.existsSync(`src/images/${slug}.${ext}`));
    return type ? `/images/${slug}.${type}` : null;
  });

  eleventyConfig.addFilter('year', () => new Date().getFullYear());

  return {
    dir: { input: 'src', output: '_site', includes: '_includes', data: '_data' },
  };
}
