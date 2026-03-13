// src/components/GoogleLoginWrapper.jsx
import { useEffect } from "react";

export default function GoogleLoginWrapper({ onSuccess, onError }) {
    useEffect(() => {
        if (!window.google) return;

        // 1️⃣ Initialize Google Sign-In
        google.accounts.id.initialize({
            client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
            callback: onSuccess,
        });

        // 2️⃣ Render the Google Sign-In button
        google.accounts.id.renderButton(
            document.getElementById("googleSignInDiv"),
            {
                theme: "outline",
                size: "large",
                text: "signin_with", // must NOT be undefined
                shape: "rectangular",
                width: 240,
            }
        );

        // Optional: automatic prompt
        // google.accounts.id.prompt();
    }, []);

    return (
        <div id="googleSignInDiv"></div> // This is where the button will appear
    );
}