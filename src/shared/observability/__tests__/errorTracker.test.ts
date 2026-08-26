import { reportClientError, setErrorTrackingClient } from '../errorTracker';

describe('error tracking adapter boundary', () => {
  afterEach(() => setErrorTrackingClient(null));

  it('captures redacted error and correlation context', () => {
    const captureException = jest.fn();
    setErrorTrackingClient({ captureException });
    reportClientError(new Error('token=secret-value'), { correlationId: 'corr-1', detail: 'password=not-for-logs' });
    expect(captureException).toHaveBeenCalledWith(expect.objectContaining({ message: expect.not.stringContaining('secret-value') }), expect.objectContaining({ correlationId: 'corr-1', detail: expect.not.stringContaining('not-for-logs') }));
  });
});
