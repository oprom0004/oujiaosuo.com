/**
 * Worker Domain Configuration
 * 
 * 专门用于配置 Cloudflare Worker 的访问地址。
 * 如果域名被封，只需修改此文件即可。
 */

export const WORKER_DOMAINS = [
    '/return.json', // 同域 Worker 缓存代理 (首选)
    'https://ooo.clickwar.app/return.json',
    'https://app.okooyi.com/return.json',
    'https://ouyi26.download/return.json',
    'https://cfgreturn.pages.dev/return.json'  // Pages 静态源 (最后的保底)
];
