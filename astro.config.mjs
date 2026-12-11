// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';

const alertTypes = new Set(['NOTE', 'TIP', 'IMPORTANT', 'WARNING', 'CAUTION']);

function rehypeGithubAlerts() {
  return (tree) => {
    for (const node of tree.children ?? []) {
      if (node.type !== 'element' || node.tagName !== 'blockquote') continue;

      const firstParagraph = node.children?.find((child) => child.type === 'element' && child.tagName === 'p');
      const marker = firstParagraph?.children?.find((child) => child.type === 'text' && /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:\s|$)/.test(child.value));
      if (!marker) continue;

      const match = marker.value.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:[ \t]+([^\r\n]*))?/);
      if (!match) continue;

      const type = match[1].toLowerCase();
      const customTitle = match[2]?.trim();
      marker.value = marker.value.slice(match[0].length);
      if (!marker.value) firstParagraph.children.splice(firstParagraph.children.indexOf(marker), 1);
      if (firstParagraph.children.length === 0) node.children.splice(node.children.indexOf(firstParagraph), 1);
      node.properties ??= {};
      node.properties.className = [...(node.properties.className ?? []), 'markdown-alert', `markdown-alert-${type}`];
      node.properties.role = 'note';
      node.properties['data-alert-title'] = customTitle || `${match[1][0]}${match[1].slice(1).toLowerCase()}`;
    }
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://aadityarshah.github.io',
  base: '/',
  redirects: {
    '/notes': '/posts/',
    '/notes/[slug]': '/posts/[slug]',
  },
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex, rehypeGithubAlerts],
    }),
  },
});
