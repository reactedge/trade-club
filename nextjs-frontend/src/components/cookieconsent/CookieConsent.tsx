"use client";

import { useSyncExternalStore } from "react";
import { GoogleTagManager } from "@next/third-parties/google";
import "./CookieConsent.css";

type Consent = "accepted" | "rejected";

let temporaryConsent: Consent | undefined;

function readConsent() {
    try {
        return temporaryConsent ?? localStorage.getItem("analytics-consent");
    } catch {
        return "rejected";
    }
}

function subscribe(refresh: () => void) {
    window.addEventListener("analytics-consent", refresh);
    window.addEventListener("storage", refresh);
    return () => {
        window.removeEventListener("analytics-consent", refresh);
        window.removeEventListener("storage", refresh);
    };
}

function updateConsent(value: Consent) {
    try {
        localStorage.setItem("analytics-consent", value);
        temporaryConsent = undefined;
    } catch {
        temporaryConsent = value;
    }
    window.dispatchEvent(new Event("analytics-consent"));
}

export default function CookieConsent() {
    const consent = useSyncExternalStore(subscribe, readConsent, () => undefined);
    if (consent === undefined) return null;

    if (consent === "accepted") {
        return <GoogleTagManager gtmId="GTM-NVXLL2XD" />;
    }

    if (consent === "rejected") return null;

    return (
        <aside
            className="cookie-consent"
            aria-labelledby="cookie-consent-title"
        >
            <h2 id="cookie-consent-title">
                Your privacy matters
            </h2>

            <p>
                We use optional analytics cookies to understand
                how visitors use our website and improve your
                experience.
            </p>

            <div className="cookie-consent-actions">
                <button
                    type="button"
                    className="cookie-consent-reject"
                    onClick={() => updateConsent("rejected")}
                >
                    Reject analytics
                </button>

                <button
                    type="button"
                    className="cookie-consent-accept"
                    onClick={() => updateConsent("accepted")}
                >
                    Accept analytics
                </button>
            </div>
        </aside>
    );
}