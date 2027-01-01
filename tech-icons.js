/* Official downloaded & verified SVG icon mapper (zero hand-generated paths, zero external hotlinks).
 * Sources logged in ./assets/icons/SOURCES.md */
(function () {
  const BASE = './assets/icons/';

  function imgTag(key, cls) {
    if (!key) return '';
    return `<img class="${cls || 'tech-svg-img'}" src="${BASE}${key}.svg" alt="" loading="lazy" decoding="async" />`;
  }

  function iconKeyForTech(raw) {
    const s = String(raw || '').toLowerCase().trim();
    if (s.includes('gke')) return 'gke';
    if (s.includes('kubernetes')) return 'kubernetes';
    if (s.includes('pub/sub') || s.includes('pubsub')) return 'pubsub';
    if (s.includes('cloud storage') || s.includes('gcs')) return 'cloud_storage';
    if (s.includes('cloud functions')) return 'cloud_functions';
    if (s.includes('s3')) return 'aws_s3';
    if (s.includes('lambda')) return 'aws_lambda';
    if (s.includes('dynamodb')) return 'aws_dynamodb';
    if (s.includes('sqs')) return 'aws_sqs';
    if (s.includes('eventbridge')) return 'aws_eventbridge';
    if (s.includes('chrome')) return 'chrome';
    if (s.includes('aws') || s.includes('amazon')) return 'aws';
    if (s.includes('gcp') || s.includes('google cloud')) return 'gcp';
    if (s.includes('cloud run')) return 'cloudrun';
    if (s.includes('iam')) return 'iam';
    if (s.includes('vpc')) return 'vpc';
    if (s.includes('billing')) return 'billing';
    if (s.includes('monitoring')) return 'monitoring';
    if (s.includes('terraform')) return 'terraform';
    if (s.includes('docker')) return 'docker';
    if (s.includes('github actions') || s.includes('ci/cd')) return 'githubactions';
    if (s.includes('github')) return 'github';
    if (s === 'git' || s.startsWith('git ')) return 'git';
    if (s.includes('fastapi')) return 'fastapi';
    if (s.includes('pytest')) return 'pytest';
    if (s.includes('python') || s.includes('asyncio') || s.includes('socket') || s.includes('struct')) return 'python';
    if (s.includes('java ') || s === 'java' || s.includes('virtual threads') || s.includes('httpserver') || s.includes('httpclient')) return 'java';
    if (s.includes('mongo')) return 'mongodb';
    if (s.includes('express')) return 'express';
    if (s.includes('node')) return 'node';
    if (s.includes('react')) return 'react';
    if (s.includes('tailwind')) return 'tailwind';
    if (s.includes('vitest')) return 'vitest';
    if (s.includes('vite')) return 'vite';
    if (s.includes('typescript')) return 'ts';
    if (s.includes('javascript') || s === 'js') return 'js';
    if (s.includes('html')) return 'html';
    if (s.includes('css')) return 'css';
    if (s.includes('cmake') || s.includes('ctest')) return 'cmake';
    if (s.includes('gcc')) return 'gcc';
    if (s.includes('c++')) return 'cpp';
    if (s === 'c17' || s === 'c' || s.startsWith('c ')) return 'c';
    if (s.includes('linux')) return 'linux';
    if (s.includes('windows')) return 'windows';
    if (s.includes('tensorflow')) return 'tf';
    if (s.includes('keras')) return 'keras';
    if (s.includes('scikit')) return 'sklearn';
    if (s.includes('numpy')) return 'numpy';
    if (s.includes('supabase')) return 'supabase';
    if (s.includes('postgres')) return 'postgresql';
    if (s.includes('mysql')) return 'mysql';
    if (s.includes('sqlite') || s.includes('sql') || s.includes('explain query')) return 'sqlite';
    if (s.includes('leetcode') || s.includes('dsa')) return 'leetcode';
    if (s.includes('owasp')) return 'owasp';
    if (s.includes('json')) return 'json';
    if (s.includes('vercel')) return 'vercel';
    if (s.includes('render')) return 'render';
    if (s.includes('rest') || s.includes('api')) return 'api';
    if (s.includes('mitre') || s.includes('appsec') || s.includes('sarif') || s.includes('soc') || s.includes('jwt') || s.includes('hmac') || s.includes('csp') || s.includes('rbac') || s.includes('security') || s.includes('ssl')) return 'security';
    if (s.includes('http') || s.includes('rfc') || s.includes('mesh') || s.includes('network')) return 'network';
    if (s.includes('contract') || s.includes('wcag') || s.includes('qa') || s.includes('slo')) return 'qa';
    if (s.includes('stat') || s.includes('research') || s.includes('sim') || s.includes('benchmark') || s.includes('profiling') || s.includes('heuristic') || s.includes('diagnostics')) return 'research';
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
    return 'code';
  }

  window.TECH_ICONS = {
    domainSvg(domain, stack) {
      return imgTag(iconKeyForDomain(domain, stack));
    },
    techSvg(label) {
      const key = iconKeyForTech(label);
      return key ? imgTag(key) : '';
    },
  };
})();
