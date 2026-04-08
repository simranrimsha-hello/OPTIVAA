module.exports = [
"[externals]/next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[project]/src/pages/api/test-supabase.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>handler
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$supabase$2f$supabase$2d$js__$5b$external$5d$__$2840$supabase$2f$supabase$2d$js$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$29$__ = __turbopack_context__.i("[externals]/@supabase/supabase-js [external] (@supabase/supabase-js, esm_import, [project]/node_modules/@supabase/supabase-js)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$url__$5b$external$5d$__$28$url$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/url [external] (url, cjs)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$supabase$2f$supabase$2d$js__$5b$external$5d$__$2840$supabase$2f$supabase$2d$js$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$supabase$2f$supabase$2d$js__$5b$external$5d$__$2840$supabase$2f$supabase$2d$js$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
const SUPABASE_URL = ("TURBOPACK compile-time value", "https://rpwhvayknxtntjefracr.supabase.co") || '';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
async function handler(req, res) {
    console.log('[test-supabase] env: hasUrl=', !!SUPABASE_URL, 'hasServiceKey=', !!SUPABASE_SERVICE_ROLE_KEY);
    if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
        console.error('[test-supabase] Missing env vars');
        return res.status(500).json({
            error: 'Missing Supabase env vars on the server. Check .env.local and restart dev server.'
        });
    }
    // Log just the host part (safe)
    try {
        const host = new __TURBOPACK__imported__module__$5b$externals$5d2f$url__$5b$external$5d$__$28$url$2c$__cjs$29$__["URL"](SUPABASE_URL).host;
        console.log('[test-supabase] Supabase host:', host);
    } catch (e) {
        console.warn('[test-supabase] Could not parse SUPABASE_URL');
    }
    // Quick network check to the Supabase URL (will show if fetch itself fails)
    try {
        const r = await fetch(SUPABASE_URL, {
            method: 'GET'
        });
        console.log('[test-supabase] basic fetch status:', r.status);
    } catch (fetchErr) {
        console.error('[test-supabase] basic fetch failed:', fetchErr);
        // Return the error message so you can paste it here
        return res.status(500).json({
            error: `basic fetch failed: ${String(fetchErr)}`
        });
    }
    // If network check passed, try the Supabase client call
    try {
        const supabaseAdmin = (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$supabase$2f$supabase$2d$js__$5b$external$5d$__$2840$supabase$2f$supabase$2d$js$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$29$__["createClient"])(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
        const { data, error } = await supabaseAdmin.from('clinics').select('*').limit(10);
        if (error) {
            console.error('[test-supabase] supabase error:', error);
            return res.status(500).json({
                error: error.message
            });
        }
        return res.status(200).json({
            clinics: data ?? []
        });
    } catch (err) {
        console.error('[test-supabase] unexpected error:', err);
        return res.status(500).json({
            error: String(err)
        });
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__06lnxa-._.js.map