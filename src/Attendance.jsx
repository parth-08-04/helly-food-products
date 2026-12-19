
import { useCallback, useEffect, useState } from "react";
import { supabase } from "./supabase";

const today = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export default function Attendance() {
  const [date, setDate] = useState(today());
  const [labourers, setLabourers] = useState([]);
  const [records, setRecords] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadAttendance = useCallback(async () => {
    setLoading(true);
    setMessage("");
    setError("");

    try {
      // Load active labourers.
      const { data: people, error: peopleError } = await supabase
        .from("labourers")
        .select("id, labour_code, full_name")
        .eq("is_active", true)
        .order("labour_code");

      if (peopleError) throw peopleError;

      // Load attendance for the selected date.
      const { data: attendanceData, error: attendanceError } =
        await supabase
          .from("attendance")
          .select(
            "id, labourer_id, attendance_date, status, overtime_hours, notes"
          )
          .eq("attendance_date", date);

      if (attendanceError) throw attendanceError;

      const nextRecords = {};

      for (const person of people ?? []) {
        const existing = (attendanceData ?? []).find(
          (item) => item.labourer_id === person.id
        );

        nextRecords[person.id] = {
          status: existing?.status ?? "present",
          overtime_hours: String(existing?.overtime_hours ?? 0),
          notes: existing?.notes ?? "",
          existingId: existing?.id ?? null,
          dirty: false,
        };
      }

      setLabourers(people ?? []);
      setRecords(nextRecords);
    } catch (err) {
      setError(`Could not load attendance: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, [date]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadAttendance();
    }, 0);
    return () => clearTimeout(timer);
  }, [loadAttendance]);

  function updateRecord(labourerId, field, value) {
    setRecords((previous) => ({
      ...previous,
      [labourerId]: {
        ...previous[labourerId],
        [field]: value,
        dirty: true,
      },
    }));

    setMessage("");
    setError("");
  }

  async function saveAttendance() {
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError) throw authError;

      const userId = authData.user?.id;

      if (!userId) {
        throw new Error("Your session has expired. Please log in again.");
      }

      const changedPeople = labourers.filter(
        (person) => records[person.id]?.dirty
      );

      if (changedPeople.length === 0) {
        setMessage("No changes to save.");
        return;
      }

      // Validate every changed record before saving.
      for (const person of changedPeople) {
        const row = records[person.id];
        const hours = Number(row.overtime_hours);

        if (
          !["present", "absent", "half_day"].includes(row.status)
        ) {
          throw new Error(
            `Choose a valid attendance status for ${person.full_name}.`
          );
        }

        if (
          row.overtime_hours.trim() === "" ||
          !Number.isFinite(hours) ||
          hours < 0 ||
          hours > 24
        ) {
          throw new Error(
            `Overtime for ${person.full_name} must be between 0 and 24 hours.`
          );
        }

        if (row.status === "absent" && hours > 0) {
          throw new Error(
            `${person.full_name} is marked Absent. Set overtime to 0 or change the status.`
          );
        }
      }

      // Save changed records.
      for (const person of changedPeople) {
        const row = records[person.id];

        const payload = {
          labourer_id: person.id,
          attendance_date: date,
          status: row.status,
          overtime_hours: Number(row.overtime_hours),
          notes: row.notes.trim() || null,
          recorded_by: userId,
          updated_at: new Date().toISOString(),
        };

        let result;

        if (row.existingId) {
          // Update an existing attendance record.
          result = await supabase
            .from("attendance")
            .update(payload)
            .eq("id", row.existingId);
        } else {
          // Insert a new attendance record.
          result = await supabase
            .from("attendance")
            .insert(payload);
        }

        if (result.error) throw result.error;
      }

      setMessage("Attendance changes saved successfully.");
      await loadAttendance();
    } catch (err) {
      setError(`Could not save attendance: ${err.message}`);
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-amber-700 focus:outline-none";

  return (
    <div className="space-y-6">
      {/* Date selection */}
      <section className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-xl font-bold text-stone-900">
          Daily Attendance
        </h2>

        <p className="mt-1 text-sm text-stone-500">
          Select a date and record attendance for active labourers.
        </p>

        <label className="mt-5 block max-w-xs text-sm font-medium text-stone-700">
          Attendance Date
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className={`${inputClass} mt-1`}
          />
        </label>

        {message && (
          <p
            role="status"
            className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-800"
          >
            {message}
          </p>
        )}

        {error && (
          <p
            role="alert"
            className="mt-4 break-words rounded-lg bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}
      </section>

      {/* Labourer attendance records */}
      <section className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold">Labourer Attendance</h3>
            <p className="mt-1 text-sm text-stone-500">
              {labourers.length} active labourer(s)
            </p>
          </div>

          <button
            type="button"
            onClick={loadAttendance}
            disabled={loading || saving}
            className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium hover:bg-stone-100 disabled:opacity-60"
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <p className="py-8 text-center text-sm text-stone-500">
            Loading attendance...
          </p>
        ) : labourers.length === 0 ? (
          <p className="py-8 text-center text-sm text-stone-500">
            No active labourers found. Add a labourer first.
          </p>
        ) : (
          <>
            <div className="mt-4 space-y-4">
              {labourers.map((person) => {
                const row = records[person.id];

                if (!row) return null;

                return (
                  <div
                    key={person.id}
                    className="rounded-lg border border-stone-200 p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-stone-900">
                          {person.full_name}
                        </p>
                        <p className="text-xs text-stone-500">
                          {person.labour_code}
                        </p>
                      </div>

                      {row.existingId && (
                        <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-800">
                          Saved record
                        </span>
                      )}

                      {row.dirty && (
                        <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-900">
                          Unsaved changes
                        </span>
                      )}
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <label className="text-sm font-medium text-stone-700">
                        Status
                        <select
                          value={row.status}
                          onChange={(event) =>
                            updateRecord(
                              person.id,
                              "status",
                              event.target.value
                            )
                          }
                          className={`${inputClass} mt-1`}
                        >
                          <option value="present">Present</option>
                          <option value="absent">Absent</option>
                          <option value="half_day">Half Day</option>
                        </select>
                      </label>

                      <label className="text-sm font-medium text-stone-700">
                        Overtime (hours)
                        <input
                          type="number"
                          min="0"
                          max="24"
                          step="0.25"
                          value={row.overtime_hours}
                          onChange={(event) =>
                            updateRecord(
                              person.id,
                              "overtime_hours",
                              event.target.value
                            )
                          }
                          className={`${inputClass} mt-1`}
                        />
                      </label>

                      <label className="text-sm font-medium text-stone-700 sm:col-span-2">
                        Notes (optional)
                        <input
                          type="text"
                          maxLength={500}
                          value={row.notes}
                          onChange={(event) =>
                            updateRecord(
                              person.id,
                              "notes",
                              event.target.value
                            )
                          }
                          placeholder="Optional attendance notes"
                          className={`${inputClass} mt-1`}
                        />
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={saveAttendance}
              disabled={saving || loading}
              className="mt-5 rounded-lg bg-amber-900 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-800 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Attendance Changes"}
            </button>
          </>
        )}
      </section>
    </div>
  );
}
