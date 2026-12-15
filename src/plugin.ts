import {
  createPlugin,
  createRoutableExtension,
} from '@backstage/core-plugin-api';

import { rootRouteRef } from './routes';

export const nodecodePlugin = createPlugin({
  id: 'nodecode',
  routes: {
    root: rootRouteRef,
  },
});

export const NodecodePage = nodecodePlugin.provide(
  createRoutableExtension({
    name: 'NodecodePage',
    component: () =>
      import('./components/NodecodePage').then(m => m.NodecodePage),
    mountPoint: rootRouteRef,
  }),
);
