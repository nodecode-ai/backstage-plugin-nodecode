import React, { useState } from 'react';
import { Content, Header, Page } from '@backstage/core-components';

export const NodecodePage = () => {
  const [prompt, setPrompt] = useState('');
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const ask = async () => {
    setLoading(true);
    setError('');
    setAnswer('');
    try {
      // Goes through the Backstage proxy: see README for the app-config.yaml entry
      const res = await fetch('/api/proxy/nodecode/chat/completions', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          model: 'nodecode-cyber-v1',
          messages: [{ role: 'user', content: prompt }],
        }),
      });
      if (!res.ok) {
        throw new Error(`Nodecode API returned HTTP ${res.status}`);
      }
      const data = await res.json();
      setAnswer(data?.choices?.[0]?.message?.content ?? '');
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Page themeId="tool">
      <Header title="Nodecode" subtitle="Ask Nodecode Cyber v1" />
      <Content>
        <textarea
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          rows={4}
          style={{ width: '100%', marginBottom: 8 }}
          placeholder="Ask a question"
        />
        <button type="button" onClick={ask} disabled={loading || !prompt}>
          {loading ? 'Asking...' : 'Ask'}
        </button>
        {error && <p>{error}</p>}
        {answer && (
          <pre style={{ whiteSpace: 'pre-wrap' }}>{answer}</pre>
        )}
      </Content>
    </Page>
  );
};
