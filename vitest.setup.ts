// vitest.setup.ts
import { beforeAll, afterEach, afterAll, vi } from 'vitest';
import { setupServer } from 'msw/node';
import { HttpResponse, http } from 'msw';

// Establish API mocking with Mock Service Worker.
export const restHandlers = [
  http.post('https://api.resend.com/emails', ({ request }) => {
    return HttpResponse.json({
      id: 'mocked-email-id',
      from: 'onboarding@resend.dev',
      to: 'test@example.com',
      created_at: new Date().toISOString(),
    }, { status: 200 });
  }),
];

export const server = setupServer(...restHandlers);

// Start server before all tests
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));

// Close server after all tests
afterAll(() => server.close());

// Reset handlers after each test `important for test isolation`
afterEach(() => server.resetHandlers());

// Mock process.env for tests
beforeAll(() => {
  // Set a dummy API key for tests where it's expected to be present
  process.env.RESEND_API_KEY = 're_test_key';
  process.env.NOTIFY_TO = 'test@example.com';
});

// Clean up mocks after all tests
afterAll(() => {
  delete process.env.RESEND_API_KEY;
  delete process.env.NOTIFY_TO;
});