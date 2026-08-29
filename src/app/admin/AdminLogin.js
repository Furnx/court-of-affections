"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });

      if (res.ok) {
        // Refresh the page to let the server re-evaluate the cookies
        router.refresh(); 
      } else {
        setError("The registry does not recognize this key.");
      }
    } catch (err) {
      setError("An error occurred approaching the bench.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="col-root">
      <div className="col-sheet" style={{ maxWidth: "400px", marginTop: "10vh" }}>
        <h2 className="col-h3 col-h3-center">Judicial Access</h2>
        <form onSubmit={handleLogin} className="col-form">
          <label className="col-label-input">
            Enter Passcode
            <input
              type="password"
              className="col-input"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="••••••••"
            />
          </label>
          {error && <p className="col-fineprint" style={{ color: "#A61B29" }}>{error}</p>}
          <button type="submit" className="col-btn" disabled={loading || !passcode}>
            {loading ? "Verifying..." : "Enter Chambers"}
          </button>
        </form>
      </div>
    </div>
  );
}