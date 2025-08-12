// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    'index',
    'getting-started',
    {
      type: 'category',
      label: 'Architecture',
      collapsed: false,
      items: [
        'architecture/overview',
        'architecture/backend',
        'architecture/frontend',
        'data-model',
      ],
    },
    'deployment',
    {
      type: 'category',
      label: 'Exploitation',
      collapsed: false,
      items: [
        'operations/operations',
        'operations/troubleshooting',
      ],
    },
    'security-rgpd',
    'api',
    'ux',
    'glossary',
    'roadmap',
    'changelog',
  ],
};

module.exports = sidebars;