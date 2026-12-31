import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";

const authBaseURL =
  process.env.NEXT_PUBLIC_AUTH_URL ?? process.env.NEXT_PUBLIC_API_URL;

export const authClient = createAuthClient({
  baseURL: authBaseURL?.replace(/\/+$/, ""),
  fetchOptions: { credentials: "include" },
  plugins: [
    // Teaches the client about the extra user fields configured on the server.
    inferAdditionalFields({
      user: {
        role: {
          type: "string",
          required: false,
        },
        phone: {
          type: "string",
          required: false,
        },
        district: {
          type: "string",
          required: false,
        },
        address: {
          type: "string",
          required: false,
        },
        farmName: {
          type: "string",
          required: false,
        },
        // Set by an admin on the server; never sent from the browser.
        isVerified: {
          type: "boolean",
          required: false,
          input: false,
        },
      },
    }),
  ],
});

export const { useSession, signIn, signUp, signOut } = authClient;
