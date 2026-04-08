module.exports = [
"[externals]/next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/src/pages/api/webhooks/sms.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>handler
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$twilio__$5b$external$5d$__$28$twilio$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$twilio$29$__ = __turbopack_context__.i("[externals]/twilio [external] (twilio, cjs, [project]/node_modules/twilio)");
;
const accountSid = ("TURBOPACK compile-time value", "AC5135c58dd66860077abd0c0a42e1e068");
const authToken = ("TURBOPACK compile-time value", "91376b58ff0e04be63814600516c11f9");
const fromNumber = process.env.TWILIO_PHONE_NUMBER;
const client = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$twilio__$5b$external$5d$__$28$twilio$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$twilio$29$__["default"])(accountSid, authToken);
async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).json({
        error: 'Method not allowed'
    });
    const { to, message } = req.body ?? {};
    if (!to || !message) return res.status(400).json({
        error: 'Missing to or message'
    });
    try {
        const result = await client.messages.create({
            body: message,
            from: fromNumber,
            to
        });
        return res.status(200).json({
            sid: result.sid
        });
    } catch (err) {
        return res.status(500).json({
            error: err.message || String(err)
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0bzl~8a._.js.map