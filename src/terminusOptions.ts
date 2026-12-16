import { type HealthCheck, type TerminusOptions } from '@godaddy/terminus';
import type { DependencyContainer } from 'tsyringe';
import { LIVENESS_PATH, SERVICES } from '@common/constants';

export const getTerminusOptions = (container: DependencyContainer): TerminusOptions => ({
  healthChecks: { [LIVENESS_PATH]: container.resolve<HealthCheck>(SERVICES.HEALTHCHECK) },
  onSignal: container.resolve('onSignal'),
});
