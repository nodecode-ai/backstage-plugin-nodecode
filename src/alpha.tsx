import {
  createFrontendPlugin,
  PageBlueprint,
} from '@backstage/frontend-plugin-api';

import { NodecodeIcon } from './components/NodecodeIcon';
import { rootRouteRef } from './routes';

const nodecodePage = PageBlueprint.make({
  params: {
    path: '/nodecode',
    routeRef: rootRouteRef,
    loader: () =>
      import('./components/NodecodeContent').then(m => <m.NodecodeContent />),
  },
});

/** The plugin for the new frontend system. */
export default createFrontendPlugin({
  pluginId: 'nodecode',
  title: 'Nodecode',
  icon: <NodecodeIcon fontSize="inherit" />,
  extensions: [nodecodePage],
  routes: {
    root: rootRouteRef,
  },
});
