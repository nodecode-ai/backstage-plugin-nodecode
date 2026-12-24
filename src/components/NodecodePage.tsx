import { Header, Page } from '@backstage/core-components';

import { NodecodeContent } from './NodecodeContent';

export const NodecodePage = () => (
  <Page themeId="tool">
    <Header title="Nodecode" subtitle="Ask Nodecode Cyber v1" />
    <NodecodeContent />
  </Page>
);
