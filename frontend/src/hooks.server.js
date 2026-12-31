// @ts-ignore
import { IS_DEV } from '#utils/constants.js';

const langDefault = 'en';
const themeDefault =
    'body{--text:216 26% 30%;--text-high:216 45% 16%;--bg:216 33% 100%;--bg-high:214 24% 92%;--action:218 97% 28%;--accent:214 100% 21%;--error:351 49% 42%;--btn-text:#ffffff;--theme-sun:hsla(var(--action) / .85);--theme-moon:hsla(var(--accent) / .9);--border-radius:6px;}.theme-dark{--text:215 24% 78%;--text-high:222 100% 97%;--bg:215 41% 11%;--bg-high:215 37% 17%;--action:213 72% 80%;--accent:212 58% 70%;--error:351 68% 67%;--btn-text:hsl(var(--bg));--theme-sun:hsla(var(--action) / .85);--theme-moon:hsla(var(--accent) / .9);}@media (prefers-color-scheme: dark){body{--text:215 24% 78%;--text-high:222 100% 97%;--bg:215 41% 11%;--bg-high:215 37% 17%;--action:213 72% 80%;--accent:212 58% 70%;--error:351 68% 67%;--btn-text:hsl(var(--bg));--theme-sun:hsla(var(--action) / .85);--theme-moon:hsla(var(--accent) / .9);}.theme-light{--text:216 26% 30%;--text-high:216 45% 16%;--bg:216 33% 100%;--bg-high:214 24% 92%;--action:218 97% 28%;--accent:214 100% 21%;--error:351 49% 42%;--btn-text:#ffffff;--theme-sun:hsla(var(--action) / .85);--theme-moon:hsla(var(--accent) / .9);}}';

/**
 * This hook only runs during local dev and compiling into static HTML.
 * Proxy values in `vite.config.js` have a higher priority.
 *
 * We can use it to fix "error" popping up because of for instance invalid CSS
 * values inside `app.html`, which will be used in production for SSR.
 *
 * @type {import('@sveltejs/kit/hooks').Handle}
 */
export async function handle({ event, resolve }) {
    let path = event.url.pathname;

    if (path.startsWith('/auth/v1/theme/%7B%7Bclient_id%7D%7D')) {
        return new Response('{}');
    }

    if (path === '/auth/v1/clients/rauthy/logo') {
        return new Response(null);
    }

    if (path === '/auth/v1/i18n_email/%7B%7Blang%7D%7D') {
        // fixes static UI compilation.
        return new Response('{}');
    }

    if (path.startsWith('/auth/v1/i18n/') && path.includes('%7B%7B')) {
        // fixes static UI compilation. The encoded placeholder differs whenever the template
        // expression changes, so match any placeholder URL under the i18n routes.
        return new Response('{}');
    }

    if (!IS_DEV && path.startsWith('/auth/v1/i18n/')) {
        // Clean bundle URLs only appear during static compilation, where no backend runs and
        // initI18n()/initI18nAdmin() would otherwise fail their fetch. Dev runtime never reaches
        // this rule, the proxy in vite.config.js serves the real endpoint there.
        return new Response('{}');
    }

    return resolve(event, {
        transformPageChunk: ({ html }) => {
            if (IS_DEV) {
                let locale = event.cookies.get('locale') || langDefault;
                const adminPreload = path.startsWith('/auth/v1/admin')
                    ? `<link rel="preload" as="fetch" type="application/json" href="/auth/v1/i18n/admin/${locale}" />`
                    : '';
                return (
                    html
                        .replace('%lang%', locale)
                        // Tolerates whitespace and filter spelling inside the placeholder.
                        .replace(/\{\{\s*i18n_lang(\|safe)?\s*\}\}/g, locale)
                        // The hash lives only in Rust, dev drops the whole cache buster.
                        .replace(/\?h=\{\{\s*i18n_common_hash\s*\}\}/g, '')
                        .replace(/\{\{\s*i18n_admin_link(\|safe)?\s*\}\}/g, adminPreload)
                        .replace('{{theme_ts}}', new Date().getTime().toString())
                );
            } else {
                return html.replace('%lang%', '{{lang}}');
            }
        },
    });
}
