"use client";

import { useState } from "react";
import { API_URL, getJson } from "@/lib/api";
import { BTN_PRIMARY, SURFACE_CARD } from "@/lib/styles";
import { AdminHeader } from "@/components/admin/admin-header";

type Registration = { id: number; email: string; application: Record<string, unknown>; status: string; createdAt: string };

export default function WorkshopAdmin() {
  const [rows, setRows] = useState<Registration[] | null>(null);
  const [error, setError] = useState("");
  async function load() {
    setError("");
    try {
      setRows(await getJson("/python-workshop/registrations") as Registration[]);
    } catch {
      setError("Unable to load applications.");
    }
  }
  async function exportCsv() {
    setError("");
    try {
      const response = await fetch(`${API_URL}/python-workshop/registrations.csv`, { credentials: "include" });
      if (!response.ok) throw new Error();
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = url;
      link.download = "python-workshop-registrations.csv";
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      setError("Unable to export applications.");
    }
  }
  return <main>
    <AdminHeader eyebrow="Community events" title="Python workshop" />
    <p className="mt-4 text-(--muted)">Review workshop applications and export registration records.</p>
    <div className="mt-6 flex flex-wrap gap-3"><button className={BTN_PRIMARY} onClick={load}>{rows ? "Refresh applications" : "Load applications"}</button><button className={BTN_PRIMARY} onClick={exportCsv}>Export CSV</button></div>
    {error && <p role="alert" className="mt-4 text-red-500">{error}</p>}
    {rows && <div className="mt-6 space-y-3">{rows.length === 0 && <p>No applications yet.</p>}{rows.map(row => <details key={row.id} className={`${SURFACE_CARD} p-5`}><summary className="cursor-pointer font-semibold">{String(row.application.fullName)} · {row.email}</summary><dl className="mt-4 grid gap-2 text-sm">{Object.entries({ ...row.application, status: row.status, createdAt: row.createdAt }).map(([key, value]) => <div key={key} className="break-words"><dt className="font-semibold">{key}</dt><dd className="text-(--muted)">{String(value)}</dd></div>)}</dl></details>)}</div>}
  </main>;
}
