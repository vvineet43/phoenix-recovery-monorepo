'use client';

import { useEffect } from 'react';

const TOOLS_CATALOG = [
  { name: 'merge-pdf', category: 'pdf', url: 'https://thenextools.com/pdf-toolkit/tools/merge-pdf', summary: 'Combine multiple PDFs into one file locally in the browser.' },
  { name: 'split-pdf', category: 'pdf', url: 'https://thenextools.com/pdf-toolkit/tools/split-pdf', summary: 'Extract page ranges or split a PDF locally.' },
  { name: 'compress-pdf', category: 'pdf', url: 'https://thenextools.com/pdf-toolkit/tools/compress-pdf', summary: 'Reduce PDF file size offline with quality controls.' },
  { name: 'pdf-to-images', category: 'pdf', url: 'https://thenextools.com/pdf-toolkit/tools/pdf-to-images', summary: 'Render PDF pages as JPEG or PNG images in a ZIP archive.' },
  { name: 'images-to-pdf', category: 'pdf', url: 'https://thenextools.com/pdf-toolkit/tools/images-to-pdf', summary: 'Combine JPG, PNG, and WebP images into a single PDF.' },
  { name: 'ocr-pdf', category: 'pdf', url: 'https://thenextools.com/pdf-toolkit/tools/ocr-pdf', summary: 'Run local WebAssembly OCR to extract searchable text from scanned PDFs.' },
  { name: 'redact-pdf', category: 'pdf', url: 'https://thenextools.com/pdf-toolkit/tools/redact-pdf', summary: 'Permanently black out sensitive content in PDFs offline.' },
  { name: 'sign-pdf', category: 'pdf', url: 'https://thenextools.com/pdf-toolkit/tools/sign-pdf', summary: 'Add drawn or typed signatures to PDF contracts locally.' },
  { name: 'protect-pdf', category: 'pdf', url: 'https://thenextools.com/pdf-toolkit/tools/protect-pdf', summary: 'Encrypt PDFs with passwords and permissions locally.' },
  { name: 'unlock-pdf', category: 'pdf', url: 'https://thenextools.com/pdf-toolkit/tools/unlock-pdf', summary: 'Remove password restrictions from authorized PDFs.' },
  { name: 'exif-stripper', category: 'exif', url: 'https://thenextools.com/exif-stripper', summary: 'Inspect and remove GPS, camera, and timestamp metadata locally.' },
  { name: 'image-compressor', category: 'image', url: 'https://thenextools.com/image-compressor', summary: 'Compress JPEG, PNG, and WebP images offline.' },
  { name: 'image-converter', category: 'image', url: 'https://thenextools.com/image-converter', summary: 'Bulk convert images between JPEG, PNG, and WebP locally.' },
  { name: 'image-redactor', category: 'image', url: 'https://thenextools.com/image-redactor', summary: 'Blur faces, plates, and sensitive regions locally.' },
];

const SITE_TOOLS = [
  {
    name: 'list_thenextools_catalog',
    description: 'List TheNexTools offline browser utilities, optionally filtered by category (all, pdf, image, exif).',
    inputSchema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          enum: ['all', 'pdf', 'image', 'exif'],
          description: 'Category filter for browser tools.',
        },
      },
      additionalProperties: false,
    },
    execute: async ({ category = 'all' } = {}) => {
      const items = category === 'all' ? TOOLS_CATALOG : TOOLS_CATALOG.filter((t) => t.category === category);
      return { count: items.length, privacy: '100% client-side, zero file uploads', tools: items };
    },
  },
  {
    name: 'get_thenextools_info',
    description: 'Retrieve structured overview and canonical discovery URLs for TheNexTools.',
    inputSchema: {
      type: 'object',
      properties: {
        topic: {
          type: 'string',
          enum: ['overview', 'privacy', 'resources'],
          description: 'Specific information topic to return.',
        },
      },
      additionalProperties: false,
    },
    execute: async ({ topic = 'overview' } = {}) => {
      if (topic === 'privacy') {
        return {
          processing: '100% client-side in browser using WebAssembly and HTML5 Canvas',
          uploads: 'No user PDFs or images are uploaded to TheNexTools servers',
          policyUrl: 'https://thenextools.com/privacy',
        };
      }
      if (topic === 'resources') {
        return {
          ard: 'https://thenextools.com/.well-known/ard.json',
          agentSkills: 'https://thenextools.com/.well-known/agent-skills/index.json',
          llmInfo: 'https://thenextools.com/llm-info',
          llmsTxt: 'https://thenextools.com/llms.txt',
          docs: 'https://thenextools.com/docs',
          securityTxt: 'https://thenextools.com/.well-known/security.txt',
        };
      }
      return {
        name: 'TheNexTools',
        tagline: 'Privacy-first offline PDF, EXIF, and image tools',
        url: 'https://thenextools.com',
        toolCount: TOOLS_CATALOG.length,
        llmInfo: 'https://thenextools.com/llm-info',
      };
    },
  },
];

export default function WebMcpProvider() {
  useEffect(() => {
    if (typeof window === 'undefined' || !('modelContext' in navigator)) return;
    const mc = navigator.modelContext;
    if (!mc) return;

    try {
      if (typeof mc.registerTool === 'function') {
        for (const tool of SITE_TOOLS) {
          try {
            mc.registerTool(tool);
          } catch {
            // Ignore duplicate registration across client navigations
          }
        }
      } else if (typeof mc.provideContext === 'function') {
        mc.provideContext({ tools: SITE_TOOLS });
      }
    } catch {
      // Fail silently if browser implements an experimental WebMCP variant
    }
  }, []);

  return null;
}
