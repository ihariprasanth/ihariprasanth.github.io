/* Self-contained crisp inline SVG logos for domains & tech stacks (zero external requests). */
(function () {
  const ICONS = {
    aws: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#FF9900" d="M6.8 14.2c2.9 2.2 6.8 2.8 10.2 1.6.5-.2.9.4.4.8-3.6 2.3-8.4 2.1-11.9-.6-.4-.3-.1-.9.4-.8h.9z"/><path fill="#FF9900" d="M18.3 13.7c-.4-.5-2.6-.3-3.6-.1-.3 0-.3-.2-.1-.4 1.7-1.2 4.5-.9 4.8-.5.3.4-.1 3.2-1.7 4.5-.2.2-.5.1-.4-.2.4-.9 1.3-2.9 1-3.3z"/><path fill="#FFFFFF" d="M8.6 10.6V6.8h1.2v.6c.3-.4.8-.7 1.4-.7.8 0 1.4.4 1.6 1 .3-.6.9-1 1.7-1 1.1 0 1.8.7 1.8 2v2h-1.2V8.9c0-.7-.3-1.1-.9-1.1-.6 0-1 .5-1 1.2v1.6H12V8.9c0-.7-.3-1.1-.9-1.1-.6 0-1 .5-1 1.2v1.6H8.6z" opacity="0"/><text x="12" y="12.2" text-anchor="middle" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="7.4" font-weight="800" letter-spacing="-0.4">AWS</text></svg>`,

    gcp: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA4335" d="M15.4 8.9l2-2 .1-.8A7.4 7.4 0 0 0 5.1 10l.5-.1 3.9-.6s.2-.3.3-.3a4.3 4.3 0 0 1 5.6-.1z"/><path fill="#4285F4" d="M19.2 10.1a7.4 7.4 0 0 0-2.2-3.9l-2.3 2.3a4.3 4.3 0 0 1 1.5 3.4v.4a2.1 2.1 0 0 1 0 4.2H12l-.4.4v2.6l.4.4h4.2a5.2 5.2 0 0 0 3-9.8z"/><path fill="#34A853" d="M7.8 19.9H12v-3.4H7.8a2 2 0 0 1-.9-.2l-.6.2-1.7 1.7-.1.6a5.2 5.2 0 0 0 3.3 1.1z"/><path fill="#FBBC05" d="M7.8 9.5a5.2 5.2 0 0 0-3.3 9.3l2.5-2.5a2.1 2.1 0 0 1 2.8-2.8l2.5-2.5a5.2 5.2 0 0 0-4.5-1.5z"/></svg>`,

    terraform: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#844FBA" d="M9.4 4.2l5.2 3v6l-5.2-3v-6zM15.3 7.6l5.2-3v6l-5.2 3v-6zM3.5 3.5l5.2 3v6l-5.2-3v-6zM9.4 10.9l5.2 3v6l-5.2-3v-6z"/></svg>`,

    docker: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#2496ED" d="M13 7h2.2v2H13V7zm-2.6 0h2.2v2h-2.2V7zm-2.6 0H10v2H7.8V7zm0 2.4H10v2H7.8v-2zm2.6 0h2.2v2h-2.2v-2zm2.6 0h2.2v2H13v-2zm2.6 0h2.2v2h-2.2v-2zm-10.4 0h2.2v2H5.2v-2zm7.8-4.8h2.2v2H13V4.6zM21.8 11c-.5-.3-1.4-.4-2.1-.2-.1-.9-.7-1.6-1.4-2.1l-.4-.3-.3.4c-.5.6-.7 1.7-.5 2.5-.2.1-.6.3-1.2.3H2.6c-.3 1.4-.1 3 .6 4.3.9 1.7 2.5 2.9 4.9 3.3 2.5.4 5.8.2 8.2-1 1.6-.8 2.9-2.1 3.7-3.8.7 0 1.9 0 2.4-1.2.1-.1.3-.8.3-.9l-.9-1.3z"/></svg>`,

    python: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#3776AB" d="M11.9 3C7.8 3 8.1 4.8 8.1 4.8v1.9h4v.6H6.5S3.8 7 3.8 11.1s2.4 4 2.4 4h1.4v-1.9s-.1-2.4 2.4-2.4h4.1s2.3 0 2.3-2.2V4.9S16.8 3 11.9 3zm-2.2 1.1a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"/><path fill="#FFD43B" d="M12.1 21c4.1 0 3.8-1.8 3.8-1.8v-1.9h-4v-.6h5.6s2.7.3 2.7-3.8-2.4-4-2.4-4h-1.4v1.9s.1 2.4-2.4 2.4H9.9s-2.3 0-2.3 2.2v3.7S7.2 21 12.1 21zm2.2-1.1a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"/></svg>`,

    fastapi: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#009688"/><path fill="#FFFFFF" d="M12.9 6L7.5 13h4.2l-.7 5 5.5-7h-4.2l.6-5z"/></svg>`,

    java: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#5382A1" d="M8.5 17.5c3.5.7 7 .6 8.2-.2.3-.2-.1-.5-.7-.5-2.1 0-5.1.3-7.5-.1-.4-.1-.4.7 0 .8zm-.6 2.1c3.4.9 7.8.8 9.2-.2.3-.2-.2-.5-.8-.4-2.2.2-5.7.4-8.3-.2-.4-.1-.5.7-.1.8z"/><path fill="#F89820" d="M12.6 4.2c1.2 1.7-1.1 3.3-1.1 3.3s2.8-.6 1.5-2.4c-.9-1.2-1.6-2-.4-.9zm2.3 3c.7 1.4-1.2 2.4-1.2 2.4s2-.3 1.4-1.7c-.4-.9-.8-1.4-.2-.7z"/><path fill="#E76F00" d="M7.2 13.8h7.5v1.6c0 1.3-1 2.2-2.4 2.2H9.6c-1.4 0-2.4-.9-2.4-2.2v-1.6zm7.5.2h1.2c1 0 1.6.5 1.6 1.3s-.6 1.3-1.6 1.3h-1.2v-.8h1.1c.5 0 .8-.2.8-.5s-.3-.5-.8-.5h-1.1V14z"/></svg>`,

    node: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#5FA04E" d="M12 2.5L3.6 7.3v9.4L12 21.5l8.4-4.8V7.3L12 2.5zm0 2.6l6.1 3.5v7L12 19.1l-6.1-3.5v-7L12 5.1z"/><path fill="#8CC84B" d="M12 7.2l4.2 2.4v4.8L12 16.8l-4.2-2.4V9.6L12 7.2z"/></svg>`,

    react: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.1" fill="#61DAFB"/><g fill="none" stroke="#61DAFB" stroke-width="1.35"><ellipse cx="12" cy="12" rx="9.2" ry="3.6"/><ellipse cx="12" cy="12" rx="9.2" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.2" ry="3.6" transform="rotate(120 12 12)"/></g></svg>`,

    vite: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#646CFF" d="M20.3 5.2L12.5 19.2c-.2.4-.8.4-1 0L3.7 5.2c-.3-.5.1-1 .6-.9l7.7 1.4 7.7-1.4c.5-.1.9.4.6.9z"/><path fill="#FFD62E" d="M15.4 3.5l-5.7 1.1c-.2 0-.3.2-.3.4l-.4 6c0 .2.2.4.4.4l1.6-.4c.2-.1.4.1.4.4l-.5 2.5c0 .2.2.4.4.3l1-.3c.2-.1.4.1.3.3l-.8 3.6c-.1.2.2.3.4.2l.2-.2 4.1-8.2c.1-.2-.1-.4-.3-.3l-1.7.3c-.2 0-.4-.2-.3-.4l1.1-3.8c.1-.2-.1-.4-.3-.4h.4z"/></svg>`,

    js: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E"/><text x="15.2" y="18.2" text-anchor="middle" fill="#1A1A1A" font-family="system-ui,sans-serif" font-size="9.2" font-weight="900">JS</text></svg>`,

    ts: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" fill="#3178C6"/><text x="13.2" y="18" text-anchor="middle" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="9" font-weight="800">TS</text></svg>`,

    css: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#264DE4" d="M4.2 3h15.6l-1.4 15.6L12 20.6l-6.4-2L4.2 3z"/><path fill="#2965F1" d="M12 4.3v14.9l5.2-1.6L18.3 4.3H12z"/><path fill="#FFFFFF" d="M7.7 7.6h8.6l-.3 2.5H9.9l.2 2h5.7l-.4 4.1L12 17.2l-3.4-1-.2-2.4h2.1l.1 1 1.4.4 1.4-.4.2-1.6H8l-.3-5.6z"/></svg>`,

    cpp: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#00599C" d="M12 2.4l8.3 4.8v9.6L12 21.6l-8.3-4.8V7.2L12 2.4z"/><path fill="#004482" d="M20.3 7.2v9.6L12 21.6V12l8.3-4.8z"/><path fill="#FFFFFF" d="M12 7.4a4.6 4.6 0 1 0 3.7 7.3l-1.7-1a2.6 2.6 0 1 1 0-3.4l1.7-1A4.6 4.6 0 0 0 12 7.4z"/><path fill="#FFFFFF" d="M15.8 11.4h1v-1h.8v1h1v.8h-1v1h-.8v-1h-1v-.8z"/></svg>`,

    c: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#5C6BC0" d="M12 2.4l8.3 4.8v9.6L12 21.6l-8.3-4.8V7.2L12 2.4z"/><path fill="#FFFFFF" d="M12 7.2a4.8 4.8 0 1 0 3.9 7.6l-1.8-1a2.7 2.7 0 1 1 0-3.6l1.8-1A4.8 4.8 0 0 0 12 7.2z"/></svg>`,

    tf: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#FF6F00" d="M12.3 2.5L4 7.3v3.5l5.4-3.1v13.8l2.9-1.7V11l2.9 1.7V9.4l-2.9-1.7V5.9l5.4 3.1V5.5l-5.4-3z"/><path fill="#FFA800" d="M15.2 12.7l3 1.7V11l-3-1.7v3.4z"/></svg>`,

    sqlite: `<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="6.2" rx="7" ry="2.8" fill="#4DA3FF"/><path fill="none" stroke="#4DA3FF" stroke-width="1.8" d="M5 6.2v11.4c0 1.6 3.1 2.9 7 2.9s7-1.3 7-2.9V6.2"/><path fill="none" stroke="#93C5FD" stroke-width="1.5" d="M5 11.8c0 1.6 3.1 2.9 7 2.9s7-1.3 7-2.9"/></svg>`,

    github: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#E2E8F0" d="M12 2.3a9.7 9.7 0 0 0-3.1 18.9c.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.2-3.3-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.2-4.5-1.1-4.5-4.9 0-1.1.4-2 1-2.7-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.8-2.3 4.6-4.5 4.9.4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.7 9.7 0 0 0 12 2.3z"/></svg>`,

    security: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#38BDF8" d="M12 2.4l7.6 3.3v5.7c0 4.9-3.2 9.2-7.6 10.6-4.4-1.4-7.6-5.7-7.6-10.6V5.7L12 2.4z"/><path fill="#05080F" d="M10.7 14.9l-2.6-2.6 1.2-1.2 1.4 1.4 3.8-3.8 1.2 1.2-5 5z"/></svg>`,

    network: `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="#2DD4BF" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="4" ry="8.5"/><line x1="3.8" y1="9.5" x2="20.2" y2="9.5"/><line x1="3.8" y1="14.5" x2="20.2" y2="14.5"/></g></svg>`,

    fullstack: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#60A5FA" d="M12 3.2L3 7.8l9 4.6 9-4.6-9-4.6z"/><path fill="none" stroke="#93C5FD" stroke-width="1.8" stroke-linejoin="round" d="M3 12.1l9 4.6 9-4.6M3 16.3l9 4.6 9-4.6"/></svg>`,

    qa: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#34D399" fill-opacity="0.2" stroke="#34D399" stroke-width="1.8"/><path fill="none" stroke="#34D399" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M8.3 12.3l2.6 2.6 5-5.2"/></svg>`,

    research: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="#A78BFA" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M4.5 18.5h15M7 15v-4m5 4V7.5m5 7.5v-6"/></svg>`,

    vercel: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#FFFFFF" d="M12 4.5l8.8 15H3.2L12 4.5z"/></svg>`,

    render: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#46E3B7" d="M12 3.2a8.8 8.8 0 0 0 0 17.6h1.2v-5.2a3.6 3.6 0 1 1 3.6-3.6h4A8.8 8.8 0 0 0 12 3.2z"/></svg>`,

    sklearn: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9.5" cy="13.5" r="5.5" fill="#F89939" fill-opacity="0.9"/><circle cx="15" cy="9.5" r="4.8" fill="#3499CD" fill-opacity="0.9"/></svg>`,

    default: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="#4DA3FF" stroke-width="1.8"/><path fill="none" stroke="#4DA3FF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M9.5 9.5L7 12l2.5 2.5m5-5L17 12l-2.5 2.5"/></svg>`,
  };

  function iconKeyForTech(raw) {
    const s = String(raw || '').toLowerCase();
    if (s.includes('aws')) return 'aws';
    if (s.includes('gcp') || s.includes('google cloud')) return 'gcp';
    if (s.includes('terraform')) return 'terraform';
    if (s.includes('docker')) return 'docker';
    if (s.includes('fastapi')) return 'fastapi';
    if (s.includes('python') || s.includes('pytest') || s.includes('asyncio') || s.includes('socket') || s.includes('struct')) return 'python';
    if (s.includes('java ') || s === 'java' || s.includes('virtual threads') || s.includes('httpserver') || s.includes('httpclient')) return 'java';
    if (s.includes('node')) return 'node';
    if (s.includes('react')) return 'react';
    if (s.includes('vite') && !s.includes('vitest')) return 'vite';
    if (s.includes('typescript')) return 'ts';
    if (s.includes('javascript') || s === 'js') return 'js';
    if (s.includes('css')) return 'css';
    if (s.includes('c++') || s.includes('cmake') || s.includes('ctest')) return 'cpp';
    if (s === 'c17' || s === 'c' || s.includes('gcc')) return 'c';
    if (s.includes('tensorflow') || s.includes('keras')) return 'tf';
    if (s.includes('scikit')) return 'sklearn';
    if (s.includes('sqlite') || s.includes('sql')) return 'sqlite';
    if (s.includes('github')) return 'github';
    if (s.includes('owasp') || s.includes('mitre') || s.includes('appsec') || s.includes('sarif') || s.includes('soc') || s.includes('jwt') || s.includes('security') || s.includes('ssl')) return 'security';
    if (s.includes('http') || s.includes('rfc')) return 'network';
    if (s.includes('vercel')) return 'vercel';
    if (s.includes('render')) return 'render';
    if (s.includes('vitest') || s.includes('contract') || s.includes('wcag')) return 'qa';
    if (s.includes('stat') || s.includes('research') || s.includes('sim')) return 'research';
    return null;
  }

  function iconKeyForDomain(domain, stack) {
    const d = String(domain || '').toLowerCase();
    if (d.includes('aws')) return 'aws';
    if (d.includes('gcp')) return 'gcp';
    if (d.includes('ai/ml')) return 'tf';
    if (d.includes('c/c++')) return stack && stack.some((t) => /^c17$/i.test(t)) ? 'c' : 'cpp';
    if (d.includes('data') || d.includes('sql')) return 'sqlite';
    if (d.includes('devops')) return 'docker';
    if (d.includes('network')) return 'network';
    if (d.includes('cyber') || d.includes('security')) return 'security';
    if (d.includes('qa') || d.includes('sdet')) return 'qa';
    if (d.includes('research')) return 'research';
    if (d.includes('frontend')) return 'react';
    if (d.includes('full stack')) return 'fullstack';
    if (d.includes('backend')) {
      const joined = (stack || []).join(' ').toLowerCase();
      if (joined.includes('java')) return 'java';
      if (joined.includes('node')) return 'node';
      if (joined.includes('fastapi')) return 'fastapi';
      return 'python';
    }
    return 'default';
  }

  window.TECH_ICONS = {
    domainSvg(domain, stack) {
      const key = iconKeyForDomain(domain, stack);
      return ICONS[key] || ICONS.default;
    },
    techSvg(label) {
      const key = iconKeyForTech(label);
      return key ? ICONS[key] : '';
    },
  };
})();
