import { GATEWAY_CONFIG } from '../config/gateway.config';
import { FALLBACK_DATA, GatewayConfig } from '../config/fallback-data';

export type { GatewayConfig };

let cachedConfig: GatewayConfig | null = null;
let inflightPromise: Promise<GatewayConfig> | null = null;

async function fetchWithTimeout(url: string, timeoutMs: number): Promise<Response> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        return await fetch(url, {
            method: 'GET',
            headers: { 'Accept': 'application/json' },
            signal: controller.signal,
        });
    } finally {
        clearTimeout(timer);
    }
}

/**
 * Fetch download links configuration from the Gateway API.
 * 自动轮询配置的多个 Worker 节点（带超时控制与内存缓存）。
 * 当所有节点都失败时，才降级到本地 Fallback 数据。
 */
export async function fetchGatewayConfig(): Promise<GatewayConfig> {
    if (cachedConfig) return cachedConfig;
    if (inflightPromise) return inflightPromise;

    inflightPromise = (async () => {
        const { endpoints } = GATEWAY_CONFIG.gateway;

        if (!endpoints || endpoints.length === 0) {
            return FALLBACK_DATA;
        }

        for (const url of endpoints) {
            if (!url) continue;

            try {
                const timeoutMs = url.startsWith('/') ? 3500 : 4500;
                const response = await fetchWithTimeout(url, timeoutMs);

                if (response.ok) {
                    const data = await response.json();
                    if (data && data.web && data.android) {
                        cachedConfig = data;
                        return data;
                    }
                } else {
                    console.warn(`Gateway fetch failed for ${url}: ${response.status}`);
                }
            } catch (error) {
                console.warn(`Gateway connection error for ${url}:`, error);
            }
        }

        console.error('All gateway endpoints failed. Falling back to local data.');
        return FALLBACK_DATA;
    })();

    try {
        return await inflightPromise;
    } finally {
        inflightPromise = null;
    }
}
