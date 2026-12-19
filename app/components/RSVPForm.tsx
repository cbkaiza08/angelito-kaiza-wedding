
"use client";

import { useState } from "react";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbw60hdtiXvYKKxEyjqao2JsPtBbtW93L_90cyuPxg7vE5uwnUCXz0rOZi_cfUrfMGE/exec";

export default function RSVPForm() {
  const [guestName, setGuestName] = useState("");
  const [attendance, setAttendance] = useState("Attending");
  const [guestCount, setGuestCount] = useState("1");
  const [companionNames, setCompanionNames] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setNotice("");

    const data = {
      guestName,
      attendance,
      guestCount: attendance === "Attending" ? guestCount : "0",
      companionNames: attendance === "Attending" ? companionNames : "",
      message,
    };

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(data),
      });

      setNotice(
        "Maraming salamat! Naipadala ang inyong tugon."
      );

      setGuestName("");
      setAttendance("Attending");
      setGuestCount("1");
      setCompanionNames("");
      setMessage("");
    } catch {
      setNotice(
        "Hindi naipadala ang tugon. Pakisubukang muli."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="rsvp-form" onSubmit={handleSubmit}>
      <label>Buong Pangalan</label>
      <input
        type="text"
        value={guestName}
        onChange={(e) => setGuestName(e.target.value)}
        placeholder="Ilagay ang inyong pangalan"
        required
      />

      <label>Makakadalo ba kayo?</label>
      <select
        value={attendance}
        onChange={(e) => setAttendance(e.target.value)}
      >
        <option value="Attending">Oo, dadalo ako!</option>
        <option value="Not Attending">
          Paumanhin, hindi ako makakadalo.
        </option>
      </select>

      {attendance === "Attending" && (
        <>
          <label>Bilang ng Dadalo (Kasama ang Iyong Sarili)</label>
          <input
            type="number"
            min="1"
            max="20"
            value={guestCount}
            onChange={(e) => setGuestCount(e.target.value)}
            required
          />

          <label>Pangalan ng mga Kasama</label>
          <textarea
            value={companionNames}
            onChange={(e) => setCompanionNames(e.target.value)}
            placeholder="Ilagay ang pangalan ng inyong mga kasama"
            rows={2}
          />
        </>
      )}

      <label>Mensahe (Opsyonal)</label>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Maaari kayong mag-iwan ng mensahe..."
        rows={3}
      />

      <button type="submit" disabled={submitting}>
        {submitting ? "IPINADADALA..." : "IPADALA ANG TUGON"}
      </button>

      {notice && <p className="rsvp-notice">{notice}</p>}
    </form>
  );
}
