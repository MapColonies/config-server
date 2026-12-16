import { describe, beforeEach, afterEach, it, expect, vi } from 'vitest';
import { jsLogger } from '@map-colonies/js-logger';
import type { DependencyContainer } from 'tsyringe';
import type { Pool } from 'pg';
import { getApp } from '@src/app';
import { SERVICES } from '@common/constants';
import { tracing } from '@common/tracing';
import { getTerminusOptions } from '@src/terminusOptions';

describe('terminus options', function () {
  let dependencyContainer: DependencyContainer;

  beforeEach(async function () {
    [, dependencyContainer] = await getApp({
      override: [{ token: SERVICES.LOGGER, provider: { useValue: jsLogger({ enabled: false }) } }],
      useChild: true,
    });
  });

  afterEach(async function () {
    vi.restoreAllMocks();
    await dependencyContainer.resolve<Pool>(SERVICES.PG_POOL).end();
  });

  it('should register only the health check paths', function () {
    const options = getTerminusOptions(dependencyContainer);

    expect(Object.keys(options.healthChecks ?? {})).toEqual(['/liveness']);
  });

  it('should stop tracing and close the database pool when terminus calls onSignal', async function () {
    const stopTracing = vi.spyOn(tracing, 'stop').mockResolvedValue(undefined);
    const endPool = vi.spyOn(dependencyContainer.resolve<Pool>(SERVICES.PG_POOL), 'end').mockResolvedValue(undefined);
    const options = getTerminusOptions(dependencyContainer);

    await options.onSignal?.();

    expect(stopTracing).toHaveBeenCalledTimes(1);
    expect(endPool).toHaveBeenCalledTimes(1);
  });
});
