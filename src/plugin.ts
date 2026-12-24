import {
  createPlugin,
  createRoutableExtension,
} from '@backstage/core-plugin-api';

import { rootRouteRef } from './routes';

/** The plugin for the old frontend system. */
export const nodecodePlugin = createPlugin({
  id: 'nodecode',
  routes: {
    root: rootRouteRef,
  },
});

/** The Nodecode page for the old frontend system. */
export const NodecodePage = nodecodePlugin.provide(
  createRoutableExtension({
    name: 'NodecodePage',
    component: () =>
      import('./components/NodecodePage').then(m => m.NodecodePage),
    mountPoint: rootRouteRef,
  }),
);
