# Nodecode for Backstage

A Backstage page where your developers can ask [Nodecode Cyber v1](https://nodecode.ai/cyber), an uncensored LLM for security work. The API key stays on your Backstage backend.

![The Nodecode page in Backstage: a question about open ports and the answer below it](docs/new-frontend.png)

## Install

```sh
yarn --cwd packages/app add @foresightlabs/backstage-plugin-nodecode
```

### 1. Add the API key

Make a key at [nodecode.ai/account/keys](https://nodecode.ai/account/keys), set it as `NODECODE_API_KEY` where the backend runs, and add this to `app-config.yaml`:

```yaml
proxy:
  endpoints:
    '/nodecode':
      target: https://api.nodecode.ai/v1
      headers:
        Authorization: Bearer ${NODECODE_API_KEY}
```

The [proxy backend](https://backstage.io/docs/plugins/proxying) adds the key to each request, so it never reaches the browser. Only signed-in users can call it.

### 2. Add the page

**New frontend system.** If your app discovers plugins (`app.packages: all`, the default in new apps), you're done: the page is at `/nodecode` and in the sidebar. Otherwise, add the plugin in `packages/app/src/App.tsx`:

```tsx
import nodecodePlugin from '@foresightlabs/backstage-plugin-nodecode/alpha';

const app = createApp({
  features: [nodecodePlugin],
});
```

**Old frontend system.** Add a route in `packages/app/src/App.tsx`:

```tsx
import { NodecodePage } from '@foresightlabs/backstage-plugin-nodecode';

<Route path="/nodecode" element={<NodecodePage />} />;
```

![The same page in an app on the old frontend system](docs/old-frontend.png)

## What it sends

Only the question typed on the page. Each question is sent on its own, without earlier ones and without anything from your catalog.

## Development

```sh
yarn install
yarn tsc && yarn lint && yarn test && yarn build
```

MIT license. Issues and pull requests are welcome.
