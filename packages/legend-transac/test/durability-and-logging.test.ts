import type { Channel, ConsumeMessage } from 'amqplib';
import type { EventPayload } from '../src/@types/event/events';

jest.mock('uuid', () => ({ v7: () => 'msg-id' }));
jest.mock('../src/Broker/sendChannel', () => ({ getSendChannel: jest.fn() }));
jest.mock('../src/Broker/PublishAuditEvent', () => ({ publishAuditEvent: jest.fn(() => Promise.resolve()) }));
jest.mock('../src/Connections', () => ({ getStoredConfig: () => ({ microservice: 'auth' }) }));

import { getSendChannel } from '../src/Broker/sendChannel';
import { publishAuditEvent } from '../src/Broker/PublishAuditEvent';
import { publishEvent } from '../src/Broker/PublishToExchange';
import { EventsConsumeChannel } from '../src/Consumer/channels/Events';

const buildMsg = (headers: Record<string, unknown> = {}): ConsumeMessage =>
  ({
    content: Buffer.from('secret@example.com'),
    fields: { exchange: 'matching_exchange' },
    properties: { headers, messageId: 'm-1', appId: 'auth' },
  }) as unknown as ConsumeMessage;

const buildChannel = () => ({ nack: jest.fn(), publish: jest.fn() }) as unknown as Channel;

afterEach(() => {
  jest.clearAllMocks();
});

describe('publishEvent durability', () => {
  it('publishes persistent and resolves only after the broker confirms', async () => {
    let confirm: ((err: Error | null) => void) | undefined;
    const publish = jest.fn((_e, _k, _c, _o, cb) => {
      confirm = cb;
      return true;
    });
    (getSendChannel as jest.Mock).mockResolvedValue({ publish });

    let resolved = false;
    const pending = publishEvent({ id: '1', email: 'a@b.c', username: 'u', userlastname: 'l' }, 'auth.new_user').then(
      () => {
        resolved = true;
      },
    );
    await new Promise((r) => setImmediate(r));

    expect(publish.mock.calls[0][3]).toMatchObject({ persistent: true });
    expect(resolved).toBe(false);
    confirm?.(null);
    await pending;
    expect(resolved).toBe(true);
  });

  it('rejects when the broker nacks the publish', async () => {
    const publish = jest.fn((_e, _k, _c, _o, cb) => {
      cb(new Error('nacked'));
      return true;
    });
    (getSendChannel as jest.Mock).mockResolvedValue({ publish });
    await expect(
      publishEvent({ id: '1', email: 'a', username: 'u', userlastname: 'l' }, 'auth.new_user'),
    ).rejects.toThrow('nacked');
  });
});

describe('retry exhaustion', () => {
  it('does not log the message content when retries are exhausted', () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    const channel = new EventsConsumeChannel(
      buildChannel(),
      buildMsg({ 'x-retry-count': 3 }),
      'q',
      'billing',
      'auth.new_user',
      'e-1',
      'auth',
    );
    channel.nackWithDelay(10, 3);
    const logged = errorSpy.mock.calls.flat().join(' ');
    expect(logged).toContain('MAX NACK RETRIES REACHED');
    expect(logged).not.toContain('secret@example.com');
    errorSpy.mockRestore();
  });

  it('emits audit.dead_letter only on real discard', () => {
    const retrying = new EventsConsumeChannel(
      buildChannel(),
      buildMsg(),
      'q',
      'billing',
      'auth.new_user',
      'e-1',
      'auth',
    );
    retrying.nackWithDelay(10, 3);
    expect(publishAuditEvent).not.toHaveBeenCalled();

    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    const discarding = new EventsConsumeChannel(
      buildChannel(),
      buildMsg({ 'x-retry-count': 3 }),
      'q',
      'billing',
      'auth.new_user',
      'e-1',
      'auth',
    );
    discarding.nackWithDelay(10, 3);
    expect(publishAuditEvent).toHaveBeenCalledTimes(1);
  });
});

describe('auth.new_user contract', () => {
  it('accepts payloads with and without createdAt', () => {
    const legacy: EventPayload['auth.new_user'] = { id: '1', email: 'a', username: 'u', userlastname: 'l' };
    const dated: EventPayload['auth.new_user'] = { ...legacy, createdAt: '2026-12-09T10:00:00Z' };
    expect(legacy.createdAt).toBeUndefined();
    expect(dated.createdAt).toBe('2026-12-09T10:00:00Z');
  });
});
