import { discoveryApiRef, fetchApiRef } from '@backstage/core-plugin-api';
import { renderTestApp } from '@backstage/frontend-test-utils';
import { renderInTestApp, TestApiProvider } from '@backstage/test-utils';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import nodecodeAlphaPlugin from './alpha';
import { NodecodePage } from './components/NodecodePage';

const discoveryApi = {
  getBaseUrl: async (pluginId: string) => `http://backend/api/${pluginId}`,
};

const answering = (status: number, body: unknown) =>
  jest.fn(async () => ({
    ok: status < 400,
    status,
    json: async () => body,
  }));

const renderPage = (fetch: jest.Mock) =>
  renderInTestApp(
    <TestApiProvider
      apis={[
        [discoveryApiRef, discoveryApi],
        [fetchApiRef, { fetch }],
      ]}
    >
      <NodecodePage />
    </TestApiProvider>,
  );

describe('nodecode', () => {
  it('sends the question through the proxy and shows the answer', async () => {
    const fetch = answering(200, {
      choices: [{ message: { content: 'Port 22 is **SSH**.' } }],
    });
    await renderPage(fetch);

    expect(screen.getByRole('button', { name: 'Ask' })).toBeDisabled();
    await userEvent.type(
      screen.getByLabelText('Your question'),
      'What is port 22?',
    );
    await userEvent.click(screen.getByRole('button', { name: 'Ask' }));

    expect(await screen.findByText('SSH')).toBeInTheDocument();
    const [url, init] = fetch.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('http://backend/api/proxy/nodecode/chat/completions');
    expect(JSON.parse(init.body as string)).toEqual({
      model: 'nodecode-cyber-v1',
      messages: [{ role: 'user', content: 'What is port 22?' }],
    });
  });

  it('says when the API refuses the request', async () => {
    await renderPage(answering(402, {}));
    await userEvent.type(screen.getByLabelText('Your question'), 'Hello');
    await userEvent.click(screen.getByRole('button', { name: 'Ask' }));

    expect(
      (await screen.findAllByText(/Nodecode answered HTTP 402/)).length,
    ).toBeGreaterThan(0);
  });

  it('serves its page in the new frontend system', async () => {
    renderTestApp({
      features: [nodecodeAlphaPlugin],
      initialRouteEntries: ['/nodecode'],
    });

    expect(await screen.findByLabelText('Your question')).toBeInTheDocument();
  });
});
