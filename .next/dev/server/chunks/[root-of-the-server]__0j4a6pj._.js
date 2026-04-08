module.exports = [
"[externals]/next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/src/pages/api/staff/appointments.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>handler
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$supabase$2f$supabase$2d$js__$5b$external$5d$__$2840$supabase$2f$supabase$2d$js$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$29$__ = __turbopack_context__.i("[externals]/@supabase/supabase-js [external] (@supabase/supabase-js, esm_import, [project]/node_modules/@supabase/supabase-js)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$supabase$2f$supabase$2d$js__$5b$external$5d$__$2840$supabase$2f$supabase$2d$js$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$supabase$2f$supabase$2d$js__$5b$external$5d$__$2840$supabase$2f$supabase$2d$js$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
const SUPABASE_URL = ("TURBOPACK compile-time value", "https://rpwhvayknxtntjefracr.supabase.co");
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error('Missing Supabase server env vars');
}
const supabaseAdmin = (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$supabase$2f$supabase$2d$js__$5b$external$5d$__$2840$supabase$2f$supabase$2d$js$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$29$__["createClient"])(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: {
        persistSession: false
    }
});
async function handler(req, res) {
    if (req.method !== 'GET' && req.method !== 'POST') return res.status(405).json({
        error: 'Method not allowed'
    });
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
    if (!token) return res.status(401).json({
        error: 'Missing access token'
    });
    try {
        const { data: userData, error: userErr } = await supabaseAdmin.auth.getUser(token);
        if (userErr || !userData?.user) return res.status(401).json({
            error: userErr?.message || 'Invalid token'
        });
        const authUid = userData.user.id;
        const { data: staffRows, error: staffErr } = await supabaseAdmin.from('staff').select('clinic_id').eq('auth_uid', authUid).limit(1);
        if (staffErr) return res.status(500).json({
            error: staffErr.message
        });
        if (!staffRows || staffRows.length === 0) return res.status(403).json({
            error: 'No staff record'
        });
        const clinic_id = staffRows[0].clinic_id;
        if (req.method === 'GET') {
            const { data: appointments, error: apptErr } = await supabaseAdmin.from('appointments').select('id, patient_id, pms_appointment_id, start_at, end_at, status, source, metadata, created_at').eq('clinic_id', clinic_id).order('start_at', {
                ascending: true
            }).limit(500);
            if (apptErr) return res.status(500).json({
                error: apptErr.message
            });
            return res.status(200).json({
                appointments: appointments ?? []
            });
        }
        // POST - create appointment
        const { patient_id, start_at, status = 'booked', source = 'staff', metadata = {} } = req.body ?? {};
        if (!start_at) return res.status(400).json({
            error: 'start_at is required (ISO timestamp)'
        });
        const payload = {
            clinic_id,
            patient_id: patient_id ?? null,
            start_at,
            status,
            source,
            metadata
        };
        const { data: inserted, error: insertErr } = await supabaseAdmin.from('appointments').insert(payload).select().limit(1);
        if (insertErr) return res.status(500).json({
            error: insertErr.message
        });
        return res.status(200).json({
            appointment: (inserted && inserted[0]) ?? null
        });
    } catch (err) {
        return res.status(500).json({
            error: String(err)
        });
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0j4a6pj._.js.map