
import { useCallback, useEffect, useState } from "react";
import { supabase } from "./supabase";

const today = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const emptyForm = {
  labourer_id: "",
  adjustment_date: today(),
  amount: "",
  description: "",
};

export default function Advances() {
  const [labourers, setLabourers] = useState([]);
  const [advances, setAdvances] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [filterLabourer, setFilterLabourer] = useState("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data: people, error: peopleError } = await supabase
        .from("labourers")
        .select("id, labour_code, full_name")
        .eq("is_active", true)
        .order("labour_code");

      if (peopleError) throw peopleError;

      // Load advance records. The table may also contain deductions and bonuses.
      const { data: adjustmentData, error: adjustmentError } =
        await supabase
          .from("payroll_adjustments")
          .select(
            "id, labourer_id, adjustment_date, adjustment_type, amount, description, recorded_by, created_at"
          )
          .eq("adjustment_type", "advance")
          .order("adjustment_date", { ascending: false });

      if (adjustmentError) throw adjustmentError;

      setLabourers(people ?? []);
      setAdvances(adjustmentData ?? []);

      setForm((previous) => ({
        ...previous,
        labourer_id:
          previous.labourer_id ||
          (people?.length ? people[0].id : ""),
      }));
    } catch (err) {
      setError(`Could not load advances: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadData();
    }, 0);
    return () => clearTimeout(timer);
  }, [loadData]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const amount = Number(form.amount);

      if (!form.labourer_id) {
        throw new Error("Please select a labourer.");
      }

      if (!form.adjustment_date) {
        throw new Error("Please select the advance date.");
      }

      if (!Number.isFinite(amount) || amount <= 0) {
        throw new Error("Advance amount must be greater than zero.");
      }

      if (!form.description.trim()) {
        throw new Error("Please enter a description.");
      }

      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError) throw authError;

      const userId = authData.user?.id;

      if (!userId) {
        throw new Error("Your session has expired. Please log in again.");
      }

      const { error: insertError } = await supabase
        .from("payroll_adjustments")
        .insert({
          labourer_id: form.labourer_id,
          adjustment_date: form.adjustment_date,
          adjustment_type: "advance",
          amount,
          description: form.description.trim(),
          recorded_by: userId,
        });

      if (insertError) throw insertError;

      setMessage("Advance recorded successfully.");
      setForm({
        labourer_id: form.labourer_id,
        adjustment_date: today(),
        amount: "",
        description: "",
      });

      await loadData();
    } catch (err) {
      setError(`Could not save advance: ${err.message}`);
    } finally {
      setSaving(false);
    }
  }

  const labourerNames = Object.fromEntries(
    labourers.map((person) => [
      person.id,
      `${person.labour_code} — ${person.full_name}`,
    ])
  );

  // Include inactive labourers in the history display if their records exist.
  const [allNames, setAllNames] = useState({});

  useEffect(() => {
    async function loadAllNames() {
      const { data, error: namesError } = await supabase
        .from("labourers")
        .select("id, labour_code, full_name");

      if (!namesError && data) {
        setAllNames(
          Object.fromEntries(
            data.map((person) => [
              person.id,
              `${person.labour_code} — ${person.full_name}`,
            ])
          )
        );
      }
    }

    loadAllNames();
  }, [advances]);

  const filteredAdvances = advances.filter((advance) => {
    const name =
      allNames[advance.labourer_id] ||
      labourerNames[advance.labourer_id] ||
      "Unknown labourer";

    const matchesSearch =
      name.toLowerCase().includes(search.trim().toLowerCase()) ||
      advance.description.toLowerCase().includes(search.trim().toLowerCase());

    const matchesLabourer =
      filterLabourer === "all" ||
      advance.labourer_id === filterLabourer;

    return matchesSearch && matchesLabourer;
  });

  const totalShown = filteredAdvances.reduce(
    (sum, advance) => sum + Number(advance.amount),
    0
  );

  const inputClass =
    "mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm focus:border-amber-700 focus:outline-none";

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-xl font-bold text-stone-900">
          Record Labour Advance
        </h2>

        <p className="mt-1 text-sm text-stone-500">
          Record money given to a labourer before salary payment.
        </p>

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

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-stone-700">
              Labourer *
              <select
                name="labourer_id"
                value={form.labourer_id}
                onChange={updateField}
                required
                className={inputClass}
              >
                <option value="">Select labourer</option>
                {labourers.map((person) => (
                  <option key={person.id} value={person.id}>
                    {person.labour_code} — {person.full_name}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm font-medium text-stone-700">
              Advance Date *
              <input
                type="date"
                name="adjustment_date"
                value={form.adjustment_date}
                onChange={updateField}
                required
                className={inputClass}
              />
            </label>

            <label className="text-sm font-medium text-stone-700">
              Amount (₹) *
              <input
                type="number"
                name="amount"
                value={form.amount}
                onChange={updateField}
                min="0.01"
                step="0.01"
                placeholder="Enter amount"
                required
                className={inputClass}
              />
            </label>

            <label className="text-sm font-medium text-stone-700">
              Description *
              <input
                type="text"
                name="description"
                value={form.description}
                onChange={updateField}
                maxLength={500}
                placeholder="e.g. Festival advance"
                required
                className={inputClass}
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={saving || labourers.length === 0}
            className="rounded-lg bg-amber-900 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-800 disabled:opacity-60"
          >
            {saving ? "Saving..." : "Record Advance"}
          </button>

          {labourers.length === 0 && !loading && (
            <p className="text-sm text-stone-500">
              Add or reactivate a labourer before recording an advance.
            </p>
          )}
        </form>
      </section>

      <section className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-stone-900">
              Advance History
            </h2>
            <p className="mt-1 text-sm text-stone-500">
              {filteredAdvances.length} record(s) displayed
            </p>
          </div>

          <button
            type="button"
            onClick={loadData}
            disabled={loading || saving}
            className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium hover:bg-stone-100 disabled:opacity-60"
          >
            Refresh
          </button>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search labourer or description..."
            aria-label="Search advances"
            className={inputClass}
          />

          <select
            value={filterLabourer}
            onChange={(event) => setFilterLabourer(event.target.value)}
            aria-label="Filter by labourer"
            className={inputClass}
          >
            <option value="all">All labourers</option>
            {Object.entries(allNames).map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 rounded-lg bg-amber-50 p-4">
          <p className="text-sm text-amber-900">Total advances displayed</p>
          <p className="mt-1 text-2xl font-bold text-amber-950">
            ₹{totalShown.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
        </div>

        {loading ? (
          <p className="py-8 text-center text-sm text-stone-500">
            Loading advances...
          </p>
        ) : filteredAdvances.length === 0 ? (
          <p className="py-8 text-center text-sm text-stone-500">
            No advances found.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-50 text-stone-600">
                  <th className="px-3 py-3 font-semibold">Date</th>
                  <th className="px-3 py-3 font-semibold">Labourer</th>
                  <th className="px-3 py-3 font-semibold">Description</th>
                  <th className="px-3 py-3 text-right font-semibold">
                    Amount
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredAdvances.map((advance) => (
                  <tr
                    key={advance.id}
                    className="border-b border-stone-100 last:border-0"
                  >
                    <td className="px-3 py-3">
                      {advance.adjustment_date}
                    </td>
                    <td className="px-3 py-3">
                      {allNames[advance.labourer_id] ||
                        labourerNames[advance.labourer_id] ||
                        "Unknown labourer"}
                    </td>
                    <td className="px-3 py-3">
                      {advance.description}
                    </td>
                    <td className="px-3 py-3 text-right font-semibold">
                      ₹{Number(advance.amount).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
