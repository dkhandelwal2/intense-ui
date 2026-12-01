const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.join(__dirname, '../../../');
const COMPONENTS_DIR = path.join(ROOT_DIR, 'apps/web/src/components/ui');
const ASSETS_DIR = path.join(ROOT_DIR, 'apps/web/src/assets/svg');
const HOOKS_DIR = path.join(ROOT_DIR, 'apps/web/src/hooks');
const CONFIG_DIR = path.join(ROOT_DIR, 'apps/web/src/config');
const SYNC_DIR = path.join(__dirname, '../src/components');
const SYNC_ASSETS_DIR = path.join(__dirname, '../src/assets/svg');
const SYNC_HOOKS_DIR = path.join(__dirname, '../src/hooks');
const DIST_DIR = path.join(__dirname, '../dist');
const CONFIG_PATH = path.join(__dirname, '../registry-config.json');
const REGISTRY_CONFIG_DIR = path.join(__dirname, '../src/config');

function loadSiteConfig() {
  const sitePath = path.join(ROOT_DIR, 'apps/web/src/config/site.ts');
  const registryPath = path.join(ROOT_DIR, 'apps/web/src/config/registry.ts');
  const siteContent = fs.existsSync(sitePath) ? fs.readFileSync(sitePath, 'utf8') : '';
  const registryContent = fs.existsSync(registryPath) ? fs.readFileSync(registryPath, 'utf8') : '';
  const combined = `${siteContent}\n${registryContent}`;

  const u = combined.match(/SITE_URL\s*=\s*["']([^"']+)["']/);
  const idx = combined.match(/REGISTRY_INDEX:\s*["']([^"']+)["']/);
  const itm = combined.match(/REGISTRY_ITEM:\s*["']([^"']+)["']/);
  const pkg = combined.match(/PACKAGE_NAME\s*=\s*["']([^"']+)["']/);

  return {
    name: pkg ? pkg[1] : 'intense-ui',
    homepage: process.env.NEXT_PUBLIC_SITE_URL || (u ? u[1] : ''),
    schema: { registry: idx ? idx[1] : '', registryItem: itm ? itm[1] : '' },
  };
}

const registryMeta = loadSiteConfig();

const KNOWN_PACKAGES = {
  'framer-motion': /from\s+["']framer-motion/,
  'lucide-react': /from\s+["']lucide-react/,
  'clsx': /from\s+["']clsx/,
  'tailwind-merge': /from\s+["']tailwind-merge/,
  'react-icons': /from\s+["']react-icons/,
  '@radix-ui/react-slot': /from\s+["']@radix-ui\/react-slot/,
  'class-variance-authority': /from\s+["']class-variance-authority/,
  'cmdk': /from\s+["']cmdk/,
  'sonner': /from\s+["']sonner/,
  'zustand': /from\s+["']zustand/,
};

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function getFiles(dir, base = '') {
  let res = [];
  for (const e of fs.readdirSync(path.join(dir, base), { withFileTypes: true })) {
    const rel = base ? `${base}/${e.name}` : e.name;
    if (e.isDirectory()) res = res.concat(getFiles(dir, rel));
    else if (/\.(ts|tsx)$/.test(e.name) && !e.name.includes('.test.')) res.push(rel);
  }
  return res;
}

function detectDependencies(content) {
  return Object.entries(KNOWN_PACKAGES).filter(([, r]) => r.test(content)).map(([p]) => p);
}

function detectRegistryDependencies(content) {
  const deps = [], regex = /from\s+["']@\/components\/ui\/([^"'/]+)["']/g;
  let match;
  while ((match = regex.exec(content)) !== null) deps.push(match[1]);
  return [...new Set(deps)];
}

function addAssetNestedDependencies(assetFile, assetFiles) {
  if (!fs.existsSync(path.join(ASSETS_DIR, assetFile))) return;
  const assetSrc = fs.readFileSync(path.join(ASSETS_DIR, assetFile), 'utf8');
  const subRelRegex = /from\s+["']\.\/([^"'/]+)["']/g;
  let subM;
  while ((subM = subRelRegex.exec(assetSrc)) !== null) {
    for (const subExt of ['.ts', '.tsx']) {
      const subFileName = subM[1].endsWith(subExt) ? subM[1] : subM[1] + subExt;
      if (fs.existsSync(path.join(ASSETS_DIR, subFileName)) && !assetFiles.has(subFileName)) {
        assetFiles.add(subFileName);
        addAssetNestedDependencies(subFileName, assetFiles);
      }
    }
  }
}

function detectAssetDependencies(content) {
  const assetFiles = new Set();
  if (!fs.existsSync(ASSETS_DIR)) return [];

  // 1. Direct path imports: from "@/assets/svg/<filename>"
  const directRegex = /from\s+["']@\/assets\/svg\/([^"'/]+)["']/g;
  let m;
  while ((m = directRegex.exec(content)) !== null) {
    const base = m[1];
    for (const ext of ['.tsx', '.ts']) {
      const fileName = base.endsWith(ext) ? base : base + ext;
      if (fs.existsSync(path.join(ASSETS_DIR, fileName))) {
        assetFiles.add(fileName);
        addAssetNestedDependencies(fileName, assetFiles);
      }
    }
  }

  // 2. Named imports from barrel: import { X, Y } from "@/assets/svg"
  const barrelRegex = /import\s*\{([^}]+)\}\s*from\s*["']@\/assets\/svg["']/g;
  while ((m = barrelRegex.exec(content)) !== null) {
    if (fs.existsSync(path.join(ASSETS_DIR, 'index.ts'))) {
      assetFiles.add('index.ts');
    }
    const identifiers = m[1].split(',').map((id) => id.trim().split(/\s+as\s+/)[0].trim()).filter(Boolean);
    for (const id of identifiers) {
      for (const assetFile of fs.readdirSync(ASSETS_DIR)) {
        if (assetFile === 'index.ts' || (!assetFile.endsWith('.ts') && !assetFile.endsWith('.tsx'))) continue;
        const assetSrc = fs.readFileSync(path.join(ASSETS_DIR, assetFile), 'utf8');
        if (new RegExp(`export\\s+(function|const|class|interface|type)\\s+${id}\\b`).test(assetSrc)) {
          assetFiles.add(assetFile);
          addAssetNestedDependencies(assetFile, assetFiles);
        }
      }
    }
  }

  return Array.from(assetFiles);
}

function detectConfigDependencies(content) {
  const configs = new Set();
  const regex = /from\s+["']@\/config\/([^"'/]+)["']/g;
  let m;
  while ((m = regex.exec(content)) !== null) {
    const base = m[1];
    for (const ext of ['.ts', '.tsx']) {
      const fileName = base.endsWith(ext) ? base : base + ext;
      if (fs.existsSync(path.join(CONFIG_DIR, fileName))) {
        configs.add(fileName);
      }
    }
  }
  return Array.from(configs);
}

function detectHookDependencies(content) {
  const hooks = new Set();
  const regex = /from\s+["']@\/hooks\/([^"'/]+)["']/g;
  let m;
  while ((m = regex.exec(content)) !== null) {
    const base = m[1];
    for (const ext of ['.ts', '.tsx']) {
      const fileName = base.endsWith(ext) ? base : base + ext;
      if (fs.existsSync(path.join(HOOKS_DIR, fileName))) {
        hooks.add(fileName);
      }
    }
  }
  return Array.from(hooks);
}

function getTitleAndDesc(name, content) {
  let title = name.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  const jsdoc = content.match(/\/\*\*\s*([\s\S]*?)\*\//);
  let description = `A beautifully designed, accessible ${title} component.`;
  if (jsdoc) {
    const t = jsdoc[1].match(/@title\s+([^\n\r*]+)/);
    if (t) title = t[1].trim();
    const cleaned = jsdoc[1].split('\n').map((l) => l.replace(/^\s*\*\s?/, '').trim()).filter((l) => l && !l.startsWith('@')).join(' ');
    if (cleaned) description = cleaned;
  }
  return { title, description };
}

function discoverComponents() {
  const entries = fs.readdirSync(COMPONENTS_DIR, { withFileTypes: true });
  const components = [];

  for (const entry of entries) {
    if (entry.name.startsWith('_') || entry.name.includes('.draft.') || entry.name.includes('.test.')) continue;
    if (entry.isDirectory()) {
      const idx = path.join(COMPONENTS_DIR, entry.name, 'index.tsx');
      if (!fs.existsSync(idx)) continue;
      const content = fs.readFileSync(idx, 'utf8');
      const { title, description } = getTitleAndDesc(entry.name, content);
      components.push({ name: entry.name, title, description, enabled: !/(@disabled|@draft)\b/i.test(content), isDir: true });
    } else if (entry.isFile() && entry.name.endsWith('.tsx')) {
      const slug = entry.name.replace(/\.tsx$/, '');
      const content = fs.readFileSync(path.join(COMPONENTS_DIR, entry.name), 'utf8');
      if (/^\s*export\s+\*\s+from\s+["']\.\//.test(content.trim())) continue;
      const { title, description } = getTitleAndDesc(slug, content);
      components.push({ name: slug, title, description, enabled: !/(@disabled|@draft)\b/i.test(content), isDir: false });
    }
  }
  return components.sort((a, b) => a.name.localeCompare(b.name));
}

function syncAssets() {
  if (!fs.existsSync(ASSETS_DIR)) return;
  ensureDir(SYNC_ASSETS_DIR);
  for (const file of fs.readdirSync(ASSETS_DIR)) {
    if (file.endsWith('.ts') || file.endsWith('.tsx')) {
      fs.writeFileSync(path.join(SYNC_ASSETS_DIR, file), fs.readFileSync(path.join(ASSETS_DIR, file)));
    }
  }
}

function resolveTransitiveDependencies(compAssetFiles, compConfigFiles, compHookFiles) {
  const scannedHooks = new Set();
  const scannedConfigs = new Set();
  let changed = true;

  const scanFile = (filePath) => {
    if (!fs.existsSync(filePath)) return;
    const content = fs.readFileSync(filePath, 'utf8');
    detectAssetDependencies(content).forEach((af) => compAssetFiles.add(af));
    detectConfigDependencies(content).forEach((cf) => {
      if (!compConfigFiles.has(cf)) changed = true;
      compConfigFiles.add(cf);
    });
    detectHookDependencies(content).forEach((hf) => {
      if (!compHookFiles.has(hf)) changed = true;
      compHookFiles.add(hf);
    });
  };

  while (changed) {
    changed = false;

    for (const hf of Array.from(compHookFiles)) {
      if (scannedHooks.has(hf)) continue;
      scannedHooks.add(hf);
      scanFile(path.join(HOOKS_DIR, hf));
    }

    for (const cf of Array.from(compConfigFiles)) {
      if (scannedConfigs.has(cf)) continue;
      scannedConfigs.add(cf);
      scanFile(path.join(CONFIG_DIR, cf));
    }
  }
}

function syncSelectedFiles(sourceDir, targetDir, requiredFiles) {
  ensureDir(targetDir);

  for (const existing of fs.readdirSync(targetDir)) {
    if ((existing.endsWith('.ts') || existing.endsWith('.tsx')) && !requiredFiles.has(existing)) {
      try { fs.unlinkSync(path.join(targetDir, existing)); } catch {}
    }
  }

  if (!fs.existsSync(sourceDir)) return;
  for (const file of requiredFiles) {
    const srcPath = path.join(sourceDir, file);
    if (fs.existsSync(srcPath)) {
      fs.writeFileSync(path.join(targetDir, file), fs.readFileSync(srcPath));
    }
  }
}

function buildRegistry() {
  const discovered = discoverComponents();
  const available = discovered.filter((c) => c.enabled);
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(discovered, null, 2) + '\n');

  ensureDir(DIST_DIR);
  ensureDir(path.join(DIST_DIR, 'components'));
  ensureDir(SYNC_DIR);
  syncAssets();

  const allRequiredHooks = new Set();
  const allRequiredConfigs = new Set();
  const registryIndex = [];

  for (const comp of available) {
    let deps = [], regDeps = [], files = [], indexFiles = [];
    const compAssetFiles = new Set();
    const compConfigFiles = new Set();
    const compHookFiles = new Set();

    if (comp.isDir) {
      const dirPath = path.join(COMPONENTS_DIR, comp.name);
      const subFiles = getFiles(dirPath);
      const targetSubDir = path.join(SYNC_DIR, comp.name);
      ensureDir(targetSubDir);
      const oldFlat = path.join(SYNC_DIR, `${comp.name}.tsx`);
      if (fs.existsSync(oldFlat)) fs.unlinkSync(oldFlat);

      const existingInTarget = fs.existsSync(targetSubDir) ? getFiles(targetSubDir) : [];
      for (const ef of existingInTarget) {
        if (!subFiles.includes(ef)) {
          try { fs.unlinkSync(path.join(targetSubDir, ef)); } catch {}
        }
      }

      for (const sf of subFiles) {
        const fileContent = fs.readFileSync(path.join(dirPath, sf), 'utf8');
        deps = [...new Set([...deps, ...detectDependencies(fileContent)])];
        regDeps = [...new Set([...regDeps, ...detectRegistryDependencies(fileContent)])];
        detectAssetDependencies(fileContent).forEach((af) => compAssetFiles.add(af));
        detectConfigDependencies(fileContent).forEach((cf) => compConfigFiles.add(cf));
        detectHookDependencies(fileContent).forEach((hf) => compHookFiles.add(hf));
        const dest = path.join(targetSubDir, sf);
        ensureDir(path.dirname(dest));
        fs.writeFileSync(dest, fileContent);
        files.push({ name: sf, content: fileContent, target: `components/ui/${comp.name}/${sf}` });
        indexFiles.push({ path: `packages/registry/src/components/${comp.name}/${sf}`, type: 'registry:file', target: `components/ui/${comp.name}/${sf}` });
      }
    } else {
      const content = fs.readFileSync(path.join(COMPONENTS_DIR, `${comp.name}.tsx`), 'utf8');
      deps = detectDependencies(content);
      regDeps = detectRegistryDependencies(content);
      detectAssetDependencies(content).forEach((af) => compAssetFiles.add(af));
      detectConfigDependencies(content).forEach((cf) => compConfigFiles.add(cf));
      detectHookDependencies(content).forEach((hf) => compHookFiles.add(hf));
      fs.writeFileSync(path.join(SYNC_DIR, `${comp.name}.tsx`), content);
      files.push({ name: `${comp.name}.tsx`, content, target: `components/ui/${comp.name}.tsx` });
      indexFiles.push({ path: `packages/registry/src/components/${comp.name}.tsx`, type: 'registry:file', target: `components/ui/${comp.name}.tsx` });
    }

    resolveTransitiveDependencies(compAssetFiles, compConfigFiles, compHookFiles);
    compConfigFiles.forEach((cf) => allRequiredConfigs.add(cf));
    compHookFiles.forEach((hf) => allRequiredHooks.add(hf));

    for (const af of compAssetFiles) {
      const assetContent = fs.readFileSync(path.join(ASSETS_DIR, af), 'utf8');
      files.push({ name: `assets/svg/${af}`, content: assetContent, target: `assets/svg/${af}` });
      indexFiles.push({ path: `packages/registry/src/assets/svg/${af}`, type: 'registry:file', target: `assets/svg/${af}` });
    }

    for (const cf of compConfigFiles) {
      const configPath = path.join(CONFIG_DIR, cf);
      if (fs.existsSync(configPath)) {
        const configContent = fs.readFileSync(configPath, 'utf8');
        files.push({ name: `config/${cf}`, content: configContent, target: `config/${cf}` });
        indexFiles.push({ path: `packages/registry/src/config/${cf}`, type: 'registry:file', target: `config/${cf}` });
      }
    }

    for (const hf of compHookFiles) {
      const hookContent = fs.readFileSync(path.join(HOOKS_DIR, hf), 'utf8');
      files.push({ name: `hooks/${hf}`, content: hookContent, target: `hooks/${hf}` });
      indexFiles.push({ path: `packages/registry/src/hooks/${hf}`, type: 'registry:hook', target: `hooks/${hf}` });
    }

    regDeps = regDeps.filter((d) => d !== comp.name);

    const compJSON = {
      $schema: registryMeta.schema.registryItem,
      name: comp.name,
      type: 'registry:ui',
      title: comp.title,
      description: comp.description,
      dependencies: deps,
      registryDependencies: regDeps,
      files,
    };

    fs.writeFileSync(path.join(DIST_DIR, 'components', `${comp.name}.json`), JSON.stringify(compJSON, null, 2));
    registryIndex.push({
      name: comp.name,
      type: 'registry:ui',
      title: comp.title,
      description: comp.description,
      dependencies: deps,
      registryDependencies: regDeps,
      files: indexFiles,
    });
  }

  syncSelectedFiles(HOOKS_DIR, SYNC_HOOKS_DIR, allRequiredHooks);
  syncSelectedFiles(CONFIG_DIR, REGISTRY_CONFIG_DIR, allRequiredConfigs);

  const registryJsonContent = JSON.stringify({
    $schema: registryMeta.schema.registry,
    name: registryMeta.name,
    homepage: registryMeta.homepage,
    items: registryIndex,
  }, null, 2);

  fs.writeFileSync(path.join(DIST_DIR, 'index.json'), JSON.stringify(registryIndex, null, 2));
  fs.writeFileSync(path.join(DIST_DIR, 'registry.json'), registryJsonContent);
  fs.writeFileSync(path.join(ROOT_DIR, 'registry.json'), registryJsonContent);

  const indexExports = available.map((c) => `export * from "./components/${c.name}";`).join('\n');
  fs.writeFileSync(path.join(__dirname, '../src/index.ts'), indexExports + '\n');

  console.log(`✅ Registry built! ${available.length} components published.`);
  available.forEach((c) => console.log(`   • ${c.name} — ${c.title}`));
}

buildRegistry();
