# @foresightlabs/backstage-plugin-nodecode

A [Backstage](https://backstage.io) frontend plugin for [Nodecode Cyber v1](https://nodecode.ai/cyber), an OpenAI-compatible chat completions API (abliterated DeepSeek V4.1 Flash, 1M context, zero data retention).

It adds a Nodecode page to the developer portal: type a prompt, the plugin calls the Backstage proxy and shows the answer.

## Install

```sh
yarn --cwd packages/app add @foresightlabs/backstage-plugin-nodecode
```

## Configure the proxy

Add a proxy endpoint to `app-config.yaml` so the API key stays on the backend:

```yaml
proxy:
  endpoints:
    '/nodecode':
      target: https://api.nodecode.ai/v1
      headers:
        Authorization: Bearer ${NODECODE_API_KEY}
```

Set `NODECODE_API_KEY` to a key from https://nodecode.ai/account/keys.

## Add the page

In `packages/app/src/App.tsx`:

```tsx
import { NodecodePage } from '@foresightlabs/backstage-plugin-nodecode';

<Route path="/nodecode" element={<NodecodePage />} />
```

## License

MIT
