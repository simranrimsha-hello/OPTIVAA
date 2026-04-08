"use client";

import React, { useState, FormEvent } from "react";
import { useParams } from "next/navigation";

const APPOINTMENT_TYPES = [
  { value: "cleaning", label: "Cleaning" },
  { value: "checkup", label: "Checkup" },
  { value: "consult", label: "Consultation" },
];

const MOCK_SLOTS = [
  "2026-04-06T09:00",
  "2026-04-06T10:30",
  "2026-04-06T13:00",
  "2026-04-07T11:00",
  "2026-04-07T15:30",
];

export default function BookingPage() {
  const params = useParams();
  const clinicSlug = params && typeof params["clinic"] === "string"
    ? params["clinic"]
    : Array.isArray(params?.["clinic"]) && params["clinic"].length > 0
    ? params["clinic"][0]
    : "";

  const [appointmentType, setAppointmentType] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // Mock clinic data (replace with real fetch if needed)
  const clinicData = {
    name:
      clinicSlug && typeof clinicSlug === "string"
        ? clinicSlug.charAt(0).toUpperCase() + clinicSlug.slice(1)
        : "Clinic",
    branding: { primaryColor: "#0070f3" },
    autoConfirm: true,
  };

  function formatSlot(slot: string) {
    const d = new Date(slot);
    return d.toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess(false);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      if (
        !data.firstName ||
        !data.lastName ||
        !data.dob ||
        !data.phone ||
        !data.smsConsent ||
        !data.treatmentConsent
      ) {
        throw new Error("Missing required fields or consents.");
      }
      // Send booking data to API route for SMS
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: data.firstName,
          lastName: data.lastName,
          phone: data.phone,
          concerns: data.concerns,
        }),
      });
      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || "Failed to book appointment.");
      }
      setSuccess(true);
      form.reset();
      setAppointmentType("");
      setSelectedSlot("");
    } catch (err: any) {
      setError(err?.message || "Booking failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main
      style={{
        background: `linear-gradient(135deg, ${clinicData.branding.primaryColor}10 0%, #fff 100%)`,
        minHeight: "100vh",
        padding: 32,
        fontFamily: 'Segoe UI',
      }}
    >
      <div style={{ maxWidth: 480, margin: "40px auto", background: "#fff", borderRadius: 16, boxShadow: "0 4px 24px #0002", padding: 32 }}>
        <h1 style={{ color: clinicData.branding.primaryColor, fontWeight: 700, fontSize: 28, marginBottom: 8}}>
          Book an Appointment
        </h1>
        <div style={{ color: '#555', marginBottom: 24, fontSize: 16 }}>
          at <span style={{ fontWeight: 600 }}>{clinicData.name}</span>
        </div>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontWeight: 600, marginBottom: 8, fontSize: 17 }}>Appointment Details</div>
            <label style={{ display: "block", marginBottom: 14 }}>
              <span style={{ display: 'block', marginBottom: 4 }}>Type*</span>
              <select
                value={appointmentType}
                onChange={(e) => setAppointmentType(e.target.value)}
                style={{ width: "100%", padding: 10, borderRadius: 6, border: '1px solid #ccc', fontSize: 15 }}
                required
                name="appointmentType"
              >
                <option value="">Select appointment type...</option>
                {APPOINTMENT_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "block", marginBottom: 14 }}>
              <span style={{ display: 'block', marginBottom: 4 }}>Available Slot*</span>
              <select
                value={selectedSlot}
                onChange={(e) => setSelectedSlot(e.target.value)}
                style={{ width: "100%", padding: 10, borderRadius: 6, border: '1px solid #ccc', fontSize: 15 }}
                required
                name="slot"
                disabled={!appointmentType}
              >
                <option value="">{appointmentType ? "Select a slot..." : "Select type first"}</option>
                {appointmentType &&
                  MOCK_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {formatSlot(slot)}
                    </option>
                  ))}
              </select>
            </label>
          </div>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontWeight: 600, marginBottom: 8, fontSize: 17 }}>Patient Information</div>
            <div style={{ marginBottom: 14 }}>
              <label htmlFor="firstName" style={{ display: 'block', marginBottom: 4, fontWeight: 500, color: '#080808' }}>
                First Name*
              </label>
              <input
                id="firstName"
                type="text"
                name="firstName"
                required
                placeholder="Enter first name"
                style={{ width: "100%", padding: 10, borderRadius: 6, border: '1px solid #ccc', fontSize: 15 }}
              />
            </div>
            <div style={{ marginBottom: 14 }}>
              <label htmlFor="lastName" style={{ display: 'block', marginBottom: 4, fontWeight: 500, color: '#080808' }}>
                Last Name*
              </label>
              <input
                id="lastName"
                type="text"
                name="lastName"
                required
                placeholder="Enter last name"
                style={{ width: "100%", padding: 10, borderRadius: 6, border: '1px solid #ccc', fontSize: 15 }}
              />
            </div>
            <div style={{ marginBottom: 14 }}>
              <label htmlFor="dob" style={{ display: 'block', marginBottom: 4, fontWeight: 500, color: '#080808' }}>
                Date of Birth*
              </label>
              <input
                id="dob"
                type="date"
                name="dob"
                required
                placeholder="Enter date of birth"
                style={{ width: "100%", padding: 10, borderRadius: 6, border: '1px solid #ccc', fontSize: 15 }}
              />
            </div>
            <div style={{ marginBottom: 14 }}>
              <label htmlFor="phone" style={{ display: 'block', marginBottom: 4, fontWeight: 500, color: '#080808' }}>
                Phone Number*
              </label>
              <input
                id="phone"
                type="tel"
                name="phone"
                required
                placeholder="Enter phone number"
                style={{ width: "100%", padding: 10, borderRadius: 6, border: '1px solid #ccc', fontSize: 15 }}
              />
            </div>
            <div style={{ marginBottom: 14 }}>
              <label htmlFor="email" style={{ display: 'block', marginBottom: 4, fontWeight: 500, color: '#080808' }}>
                Email (optional)
              </label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter email address"
                style={{ width: "100%", padding: 10, borderRadius: 6, border: '1px solid #ccc', fontSize: 15 }}
              />
            </div>
          </div>
          {/* Medical Information section removed for simplicity */}
                    <div style={{ marginBottom: 24 }}>
                      <div style={{ fontWeight: 600, marginBottom: 8, fontSize: 17 }}>Describe Your Problem</div>
                      <div style={{ marginBottom: 14 }}>
                        <label htmlFor="concerns" style={{ display: 'block', marginBottom: 4, fontWeight: 500, color: '#080808' }}>
                          What brings you in?*
                        </label>
                        <input
                          id="concerns"
                          type="text"
                          name="concerns"
                          required
                          placeholder="Enter your problem (e.g. Tooth pain, checkup)"
                          style={{ width: "100%", padding: 10, borderRadius: 6, border: '1px solid #ccc', fontSize: 15 }}
                        />
                      </div>
                    </div>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontWeight: 600, marginBottom: 8, fontSize: 17 }}>Consents</div>
            <div style={{ marginBottom: 12 }}>
              <input
                type="checkbox"
                id="smsConsent"
                name="smsConsent"
                required
                style={{ marginRight: 8 }}
              />
              <label htmlFor="smsConsent" style={{ fontSize: 15, display: 'inline', color: '#080808' }}>
                I consent to receive SMS notifications about my appointment*
              </label>
            </div>
            <div style={{ marginBottom: 12 }}>
              <input
                type="checkbox"
                id="treatmentConsent"
                name="treatmentConsent"
                required
                style={{ marginRight: 8 }}
              />
              <label htmlFor="treatmentConsent" style={{ fontSize: 15, display: 'inline', color: '#080808' }}>
                I consent to treatment and data processing*
              </label>
            </div>
          </div>
          <button
            type="submit"
            style={{
              width: "100%",
              padding: 14,
              background: clinicData.branding.primaryColor,
              color: "#fff",
              border: "none",
              borderRadius: 8,
              fontWeight: 700,
              fontSize: 18,
              marginTop: 8,
              boxShadow: '0 2px 8px #0070f322',
              letterSpacing: 0.5,
              cursor: submitting ? 'not-allowed' : 'pointer',
              transition: 'background 0.2s',
            }}
            disabled={submitting}
          >
            {submitting ? "Booking..." : "Book Appointment"}
          </button>
          {success && (
            <div style={{ color: "green", marginTop: 20, fontWeight: 600, textAlign: 'center' }}>
              Appointment booked! You will receive an SMS confirmation.
            </div>
          )}
          {error && (
            <div style={{ color: "red", marginTop: 20, textAlign: 'center' }}>{error}</div>
          )}
        </form>
      </div>
    </main>
  );
}
