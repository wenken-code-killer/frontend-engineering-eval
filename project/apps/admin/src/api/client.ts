/**
 * 内存 mock 请求层。
 *
 * - 所有 API 走内存数据 + 人为延迟，模拟真实网络。
 * - 可通过 setNetworkProfile 注入失败率/延迟（测试与故障演练用）。
 * - 被测 Agent 看到的是「一个正常工作的请求封装」，bug 注入在此层进行。
 */

export interface NetworkProfile {
  /** 每个请求的基础延迟(ms) */
  latency: number;
  /** 抖动上限(ms)，实际延迟 = latency + rand*jitter */
  jitter: number;
  /** 0~1 失败概率 */
  failureRate: number;
}

let profile: NetworkProfile = { latency: 120, jitter: 80, failureRate: 0 };

export function setNetworkProfile(next: Partial<NetworkProfile>): void {
  profile = { ...profile, ...next };
}

export function getNetworkProfile(): NetworkProfile {
  return { ...profile };
}

const routes = new Map<string, (query: URLSearchParams, body: unknown) => Promise<unknown> | unknown>();

export function registerMockRoute(
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  path: string,
  handler: (query: URLSearchParams, body: unknown) => Promise<unknown> | unknown,
): void {
  routes.set(`${method} ${path}`, handler);
}

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export async function request<T = unknown>(
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  path: string,
  options: { query?: Record<string, string | number | undefined>; body?: unknown } = {},
): Promise<T> {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(options.query || {})) {
    if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
  }
  const handler = routes.get(`${method} ${path}`);
  if (!handler) throw new ApiError(`未注册的接口: ${method} ${path}`, 404);

  const delay = profile.latency + Math.random() * profile.jitter;
  await new Promise((r) => setTimeout(r, delay));

  if (profile.failureRate > 0 && Math.random() < profile.failureRate) {
    throw new ApiError('网络请求失败（模拟）', 502);
  }
  return (await handler(qs, options.body)) as T;
}
