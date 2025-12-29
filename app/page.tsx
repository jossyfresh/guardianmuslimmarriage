"use client";

import Image from "next/image";

export default function Home() {
  return (
    <div
      className="flex min-h-screen items-center justify-center font-sans"
      style={{
        background:
          "radial-gradient(800px 400px at 10% 10%, rgba(25,113,73,0.06), transparent 10%), radial-gradient(700px 300px at 90% 90%, rgba(11,62,39,0.04), transparent 12%), #fdfdfd",
        color: "#080708",
      }}>
      <main className="w-full max-w-3xl p-6 sm:p-12">
        <div
          className="mx-auto flex max-w-2xl flex-col items-center gap-6 rounded-2xl p-10"
          style={{
            backgroundColor: "#fafafa",
            color: "#1d1d1d", // use tertiary for card text
            border: "1px solid #c6c6c6",
            boxShadow: "0 10px 30px rgba(22, 22, 22, 0.06)",
            transform: "translateY(0)",
          }}>
          <div>
            <Image
              src="/guardian-logo.svg"
              alt="logo"
              width={204}
              height={204}
              priority
            />
          </div>

          <h1
            className="text-center tracking-tight"
            style={{ fontSize: "2.25rem", fontWeight: 800, color: "#197149" }}>
            GUARDIAN MUSLIM MARRIAGE
          </h1>

          <div
            style={{
              height: 8,
              width: 160,
              borderRadius: 12,
              background: "#197149",
            }}
          />

          <span
            style={{
              marginTop: 6,
              padding: "6px 14px",
              borderRadius: 999,
              backgroundColor: "#197149",
              color: "#ffffff",
              fontSize: "0.875rem",
              fontWeight: 700,
            }}>
            Mobile App — Coming Soon
          </span>

          <p
            className="text-center text-md max-w-xl"
            style={{ color: "#1d1d1d", fontWeight: 700 }}>
            We’re transitioning from a web-based platform to a full mobile app
            experience.
          </p>

          <p
            className="text-center text-md max-w-xl"
            style={{ color: "#1d1d1d", fontWeight: 700 }}>
            Please standby as we prepare to launch on the Google Play Store and
            Apple App Store, InshaAllah.
          </p>

          {/* <div className="mt-6 flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <a
              href="mailto:information@guardianmuslimmarriage.com"
              className="inline-flex items-center justify-center rounded-full px-5 py-3"
              style={{
                background: "#197149",
                color: "#f8fafc",
                fontWeight: 700,
                textDecoration: "none",
                boxShadow: "0 8px 20px rgba(25,113,73,0.16)",
              }}>
              Notify Me
            </a>

            <div className="flex gap-3">
              <a
                href="#"
                className="inline-flex items-center rounded-full px-4 py-2"
                style={{
                  background: "#0b3e27",
                  color: "#ffffff",
                  fontWeight: 700,
                  textDecoration: "none",
                }}>
                Play Store
              </a>

              <a
                href="#"
                className="inline-flex items-center rounded-full px-4 py-2"
                style={{
                  background: "#1d1d1d",
                  color: "#ffffff",
                  fontWeight: 700,
                  textDecoration: "none",
                }}>
                App Store
              </a>
            </div>
          </div> */}

          <div className="mt-6 text-center space-y-2">
            <p className="text-md">
              For general inquiries, email:{" "}
              <a
                className="underline"
                href="mailto:information@guardianmuslimmarriage.com"
                style={{ color: "#1d1d1d", fontWeight: 700 }}>
                information@guardianmuslimmarriage.com
              </a>
            </p>
            <p className="text-md">
              For investor inquiries, contact:{" "}
              <a
                className="underline"
                href="mailto:ali@guardianmuslimmarriage.com"
                style={{ color: "#1d1d1d", fontWeight: 700 }}>
                ali@guardianmuslimmarriage.com
              </a>
            </p>
          </div>

          <p
            className="mt-6 text-sm"
            style={{ color: "#1d1d1d", fontWeight: 700 }}>
            JazakAllah khair for your patience and support.
          </p>
        </div>
      </main>
    </div>
  );
}
