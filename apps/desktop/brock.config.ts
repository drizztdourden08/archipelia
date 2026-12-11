/* @layer root-config @kind config */
import { defineBrockConfig } from '@drizztdourden08/brock-build/config';

export default defineBrockConfig({
  product: {
    id: 'archipelia',
    name: 'Archipelia',
    appId: 'com.drizztdourden08.archipelia',
    description: 'The Archipelago multiworld workflow in one app.',
    author: { name: 'drizztdourden_', email: 'drizztdourden08@users.noreply.github.com' },
    repo: { owner: 'drizztdourden08', name: 'archipelia' },
    icons: { brand: 'archipelia', rim: 'light' },
    initialProfile: 'Default',
    menu: {
      entries: {
        'bucket:multiworld:sessions': { after: 'home' },
        'menu:/library': { after: 'bucket:multiworld:sessions' },
        'bucket:multiworld:servers': { after: 'menu:/library' },
        settings: { after: 'bucket:multiworld:servers' },
        profiles: { before: 'about' },
      },
    },
  },
  targets: ['desktop', 'server'],
  server: { ports: [38290, 38281], osPackages: ['bubblewrap', 'git'], optionalAddons: ['ssh2', 'cpu-features'] },
  modules: ['secrets', 'updater'],
  mainProcess: { forbid: ['@archipelia/design'] },
  workflows: {
    testEnv: { linuxPackages: ['bubblewrap'], userNamespaces: true },
    publish: { packages: ['packages/lobby-protocol', 'packages/client-kit'], registry: 'github' },
  },
});
