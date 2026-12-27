/// <reference types="vitest/globals" />
import type { Mock } from 'vitest';

export function setupClipboardMock(): Mock<Clipboard['writeText']> {
  const mockWriteText = vi.fn<Clipboard['writeText']>();

  beforeAll(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: mockWriteText },
      writable: true,
      configurable: true
    });
  });

  beforeEach(() => {
    vi.useFakeTimers();
    mockWriteText.mockResolvedValue(undefined);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  return mockWriteText;
}
