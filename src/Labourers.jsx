
import { useCallback, useEffect, useState } from "react";
import { supabase } from "./supabase";

const DEFAULT_DAILY_WAGE = 500;
const DEFAULT_OVERTIME_RATE = 30;

const emptyForm = {
  labour_code: "",
  full_name: "",
  phone: "",
  joining_date: new Date().toLocaleDateString("en-CA"),
  notes: "",
};

export default function Labourers() {
  const [labourers, setLabourers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadLabourers = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error: fetchError } = await supabase
        .from("labourers")
        .select("*")
        .order("created_at", { ascending: false });

      if (fetchError) {
        throw fetchError;
      }

      setLabourers(data || []);
    } catch (err) {
      setError(`Could not load labourers: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadLabourers();
    }, 0);
    return () => clearTimeout(timer);
  }, [loadLabourers]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
    setSuccess("");
  }

  async function saveWageRate(labourerId) {
    const today = new Date().toLocaleDateString("en-CA");

    const { data: existingRates, error: rateFetchError } =
      await supabase
        .from("wage_rates")
        .select("id")
        .eq("labourer_id", labourerId)
        .eq("effective_from", today)
        .limit(1);

    if (rateFetchError) {
      throw rateFetchError;
    }

    if (existingRates && existingRates.length > 0) {
      const { error: updateError } = await supabase
        .from("wage_rates")
        .update({
          daily_wage: DEFAULT_DAILY_WAGE,
          overtime_hourly_rate: DEFAULT_OVERTIME_RATE,
        })
        .eq("id", existingRates[0].id);

      if (updateError) {
        throw updateError;
      }
    } else {
      const { error: insertError } = await supabase
        .from("wage_rates")
        .insert([
          {
            labourer_id: labourerId,
            daily_wage: DEFAULT_DAILY_WAGE,
            overtime_hourly_rate: DEFAULT_OVERTIME_RATE,
            effective_from: today,
          },
        ]);

      if (insertError) {
        throw insertError;
      }
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.full_name.trim()) {
      setError("Please enter the labourer's name.");
      return;
    }

    setSaving(true);

    try {
      let labourerId = editingId;

      const labourerData = {
        labour_code: form.labour_code.trim() || null,
        full_name: form.full_name.trim(),
        phone: form.phone.trim() || null,
        joining_date: form.joining_date || null,
        notes: form.notes.trim() || null,
      };

      if (editingId) {
        const { error: updateError } = await supabase
          .from("labourers")
          .update(labourerData)
          .eq("id", editingId);

        if (updateError) {
          throw updateError;
        }
      } else {
        const { data, error: insertError } = await supabase
          .from("labourers")
          .insert([labourerData])
          .select("id")
          .single();

        if (insertError) {
          throw insertError;
        }

        labourerId = data.id;
      }

      await saveWageRate(labourerId);
      await loadLabourers();

      setSuccess(
        editingId
          ? "Labourer details updated successfully."
          : "Labourer added successfully."
      );

      setForm(emptyForm);
      setEditingId(null);
    } catch (err) {
      setError(`Could not save labourer: ${err.message}`);
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(labourer) {
    setEditingId(labourer.id);
    setForm({
      labour_code: labourer.labour_code || "",
      full_name: labourer.full_name || "",
      phone: labourer.phone || "",
      joining_date: labourer.joining_date || "",
      notes: labourer.notes || "",
    });
    setError("");
    setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function toggleActive(labourer) {
    setError("");
    setSuccess("");

    const { error: updateError } = await supabase
      .from("labourers")
      .update({ is_active: !labourer.is_active })
      .eq("id", labourer.id);

    if (updateError) {
      setError(`Could not update labourer: ${updateError.message}`);
      return;
    }

    setSuccess(
      labourer.is_active
        ? "Labourer marked inactive."
        : "Labourer marked active."
    );

    await loadLabourers();
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Labour Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Add labourers and manage their details and wage rates.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          {success}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
      >
        <h2 className="text-lg font-semibold text-gray-800">
          {editingId ? "Edit Labourer" : "Add New Labourer"}
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Labour Code
            </label>
            <input
              name="labour_code"
              value={form.labour_code}
              onChange={handleChange}
              placeholder="e.g. L001"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-amber-700"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Full Name *
            </label>
            <input
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              required
              placeholder="Enter labourer's name"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-amber-700"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Phone Number
            </label>
            <input
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-amber-700"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Joining Date
            </label>
            <input
              name="joining_date"
              type="date"
              value={form.joining_date}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-amber-700"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Daily Wage
            </label>
            <input
              value={`₹${DEFAULT_DAILY_WAGE}`}
              readOnly
              className="w-full rounded-lg border border-gray-200 bg-gray-100 px-3 py-2 text-gray-600"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Overtime Rate per Hour
            </label>
            <input
              value={`₹${DEFAULT_OVERTIME_RATE}`}
              readOnly
              className="w-full rounded-lg border border-gray-200 bg-gray-100 px-3 py-2 text-gray-600"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Notes
            </label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              rows={3}
              placeholder="Optional notes"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-amber-700"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-amber-800 px-5 py-2 font-medium text-white hover:bg-amber-900 disabled:opacity-60"
          >
            {saving
              ? "Saving..."
              : editingId
                ? "Update Labourer"
                : "Add Labourer"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border border-gray-300 px-5 py-2 font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 p-5">
          <h2 className="text-lg font-semibold text-gray-800">
            Labourers List
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Total records: {labourers.length}
          </p>
        </div>

        {loading ? (
          <p className="p-5 text-gray-500">Loading labourers...</p>
        ) : labourers.length === 0 ? (
          <p className="p-5 text-gray-500">
            No labourers found. Add your first labourer above.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Daily Wage</th>
                  <th className="px-4 py-3">Overtime / Hour</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {labourers.map((labourer) => (
                  <tr key={labourer.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      {labourer.labour_code || "—"}
                    </td>
                    <td className="px-4 py-3 font-medium text-gray-800">
                      {labourer.full_name}
                    </td>
                    <td className="px-4 py-3">
                      {labourer.phone || "—"}
                    </td>
                    <td className="px-4 py-3">₹500</td>
                    <td className="px-4 py-3">₹30</td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          labourer.is_active
                            ? "rounded-full bg-green-100 px-2 py-1 text-xs text-green-700"
                            : "rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600"
                        }
                      >
                        {labourer.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => handleEdit(labourer)}
                          className="font-medium text-blue-700 hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleActive(labourer)}
                          className="font-medium text-amber-800 hover:underline"
                        >
                          {labourer.is_active
                            ? "Deactivate"
                            : "Activate"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
