import { useState } from 'react';
import {
  Content,
  InfoCard,
  MarkdownContent,
  Progress,
  ResponseErrorPanel,
} from '@backstage/core-components';
import {
  discoveryApiRef,
  fetchApiRef,
  useApi,
} from '@backstage/core-plugin-api';
import Button from '@material-ui/core/Button';
import Grid from '@material-ui/core/Grid';
import TextField from '@material-ui/core/TextField';
import useAsyncFn from 'react-use/lib/useAsyncFn';

export const NodecodeContent = () => {
  const discoveryApi = useApi(discoveryApiRef);
  const { fetch } = useApi(fetchApiRef);
  const [prompt, setPrompt] = useState('');

  // Goes through the Backstage proxy, so the API key stays on the backend:
  // see the README for the app-config.yaml entry.
  const [answer, ask] = useAsyncFn(
    async (question: string): Promise<string> => {
      const proxyUrl = await discoveryApi.getBaseUrl('proxy');
      const response = await fetch(`${proxyUrl}/nodecode/chat/completions`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          model: 'nodecode-cyber-v1',
          messages: [{ role: 'user', content: question }],
        }),
      });
      if (!response.ok) {
        throw new Error(`Nodecode answered HTTP ${response.status}`);
      }
      const completion = await response.json();
      return completion.choices?.[0]?.message?.content ?? '';
    },
    [discoveryApi, fetch],
  );

  return (
    <Content>
      <Grid container direction="column">
        <Grid item>
          <form
            onSubmit={event => {
              event.preventDefault();
              ask(prompt);
            }}
          >
            <TextField
              id="nodecode-prompt"
              label="Your question"
              variant="outlined"
              multiline
              minRows={4}
              fullWidth
              value={prompt}
              onChange={event => setPrompt(event.target.value)}
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={answer.loading || !prompt.trim()}
              style={{ marginTop: 16 }}
            >
              Ask
            </Button>
          </form>
        </Grid>
        <Grid item>
          {answer.loading && <Progress />}
          {answer.error && <ResponseErrorPanel error={answer.error} />}
          {!answer.loading && answer.value && (
            <InfoCard title="Answer">
              <MarkdownContent content={answer.value} />
            </InfoCard>
          )}
        </Grid>
      </Grid>
    </Content>
  );
};
