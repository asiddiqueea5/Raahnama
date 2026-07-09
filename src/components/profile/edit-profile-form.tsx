"use client";

import { useState } from "react";

export default function EditProfileForm() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [bio, setBio] = useState("");

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg">

      <h2 className="mb-6 text-2xl font-bold text-gray-900">
        Edit Profile
      </h2>

      <div className="space-y-5">

        <input
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Full Name"
          className="w-full rounded-2xl border border-gray-200 px-5 py-3 outline-none focus:border-emerald-500"
        />

        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone Number"
          className="w-full rounded-2xl border border-gray-200 px-5 py-3 outline-none focus:border-emerald-500"
        />

        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="City"
          className="w-full rounded-2xl border border-gray-200 px-5 py-3 outline-none focus:border-emerald-500"
        />

        <input
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          placeholder="Country"
          className="w-full rounded-2xl border border-gray-200 px-5 py-3 outline-none focus:border-emerald-500"
        />

        <textarea
          rows={4}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Tell travelers something about yourself..."
          className="w-full rounded-2xl border border-gray-200 px-5 py-3 outline-none focus:border-emerald-500"
        />

        <button
          className="w-full rounded-2xl bg-gradient-to-r from-emerald-600 to-green-600 py-3 font-semibold text-white transition hover:scale-[1.02]"
        >
          Save Changes
        </button>

      </div>

    </div>
  );
}