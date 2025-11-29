// src/pages/site-dates.tsx
import React, { useEffect, useState } from "react";
import { Calendar } from "@/components/calendar";
import { CalendarDate, DateValue } from "@internationalized/date";
import { Loader } from "@/components/loader";

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string) || "http://localhost:8000/api";

const toYMD = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export default function SiteDatesPage(): JSX.Element {
  const [loading, setLoading] = useState(false);
  const [dateMap, setDateMap] = useState<Record<string, any>>({});
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<DateValue | undefined>(undefined);

  const fetchDates = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/site-dates`);
      if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
      const json = await res.json();
      const rows = json.days || [];
      const map: Record<string, any> = {};
      rows.forEach((r: any) => (map[r.date] = r));
      setDateMap(map);
    } catch (err: any) {
      setError(err?.message || "Fetch error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDates();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isBlocked = (val: DateValue) => {
    try {
      const d = (val as CalendarDate).toDate();
      const key = toYMD(d);
      const row = dateMap[key];
      return !!row && row.isAvailable === false;
    } catch {
      return false;
    }
  };

  const handleToggle = async (value: DateValue) => {
    setError(null);
    const d = (value as CalendarDate).toDate();
    const key = toYMD(d);
    const existing = dateMap[key];
    const token = localStorage.getItem("accessToken");

    try {
      if (existing) {
        const res = await fetch(`${API_BASE}/site-dates/${existing.id}`, {
          method: "DELETE",
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        });
        if (!res.ok) {
          const json = await res.json().catch(() => ({}));
          throw new Error(json.message || `Delete failed (${res.status})`);
        }
        const copy = { ...dateMap };
        delete copy[key];
        setDateMap(copy);
      } else {
        const body = {
          date: key,
          startTime: "00:00:00",
          endTime: "23:59:59",
          isAvailable: false,
        };
        const res = await fetch(`${API_BASE}/site-dates`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify(body),
        });
        if (!res.ok) {
          const json = await res.json().catch(() => ({}));
          throw new Error(json.message || `Create failed (${res.status})`);
        }
        const json = await res.json();
        const created = json.date || json;
        setDateMap((p) => ({ ...p, [created.date]: created }));
      }
      setSelected(value);
    } catch (err: any) {
      setError(err?.message || "Toggle error");
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-3">Site Calendar</h1>

      {loading && (
        <div className="mb-2 flex items-center text-sm text-gray-600">
          <Loader size="sm" /> Loading...
        </div>
      )}
      {error && <div className="mb-2 text-sm text-red-600">{error}</div>}

      <div className="max-w-md">
        <Calendar value={selected} onChange={(v) => handleToggle(v)} isDateUnavailable={isBlocked} />
      </div>
    </div>
  );
}

