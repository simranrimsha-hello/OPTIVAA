module.exports = [
"[externals]/next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/src/pages/api/appointments.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>handler
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$twilio__$5b$external$5d$__$28$twilio$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$twilio$29$__ = __turbopack_context__.i("[externals]/twilio [external] (twilio, cjs, [project]/node_modules/twilio)");
;
const accountSid = ("TURBOPACK compile-time value", "AC5135c58dd66860077abd0c0a42e1e068");
const authToken = ("TURBOPACK compile-time value", "91376b58ff0e04be63814600516c11f9");
const fromNumber = process.env.TWILIO_FROM_NUMBER;
const twilioClient = ("TURBOPACK compile-time truthy", 1) ? (0, __TURBOPACK__imported__module__$5b$externals$5d2f$twilio__$5b$external$5d$__$28$twilio$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$twilio$29$__["default"])(accountSid, authToken) : "TURBOPACK unreachable";
async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({
            error: 'Method not allowed'
        });
    }
    const { firstName, lastName, phone, concerns } = req.body;
    if (!firstName || !lastName || !phone || !concerns) {
        return res.status(400).json({
            error: 'Missing required fields'
        });
    }
    // --- Real SMS sending logic ---
    if (!twilioClient || !fromNumber) {
        return res.status(500).json({
            error: 'Twilio is not configured. Set environment variables.'
        });
    }
    try {
        await twilioClient.messages.create({
            body: `Hi ${firstName}, your appointment for "${concerns}" is booked!`,
            from: fromNumber,
            to: phone
        });
    } catch (err) {
        return res.status(500).json({
            error: 'Failed to send SMS'
        });
    }
    return res.status(200).json({
        success: true
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0f7f0vv._.js.map