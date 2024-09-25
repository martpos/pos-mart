const slugify = (text: string) => text.toLowerCase().replace(/[^\w]+/g, '-'); // Replace spaces and special chars with hyphens

export const generateTOC = () => {
  const toc: { id: string; text: string; level: number }[] = [];
  const headings = document.querySelectorAll('h1, h2, h3');

  headings.forEach((heading) => {
    const level = parseInt(heading.tagName.substring(1), 10);
    const text = heading.textContent || '';
    const id = slugify(text);
    toc.push({ id, text, level });
  });

  return toc;
};
