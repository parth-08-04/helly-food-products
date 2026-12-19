
import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "./supabase";

const DEFAULT_DAILY_WAGE = 500;
const DEFAULT_OVERTIME_RATE = 30;

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

const currentDate = new Date();
const defaultMonth = `${currentDate.getFullYear()}-${String(
  currentDate.getMonth() + 1
).padStart(2, "0")}`;

function getMonthDates(month) {
  const [year, monthNumber] = month.split("-").map(Number);
  const lastDay = new Date(year, monthNumber, 0).getDate();

  return {
    start: `${month}-01`,
    end: `${month}-${String(lastDay).padStart(2, "0")}`,
  };
}

export default function Payroll() {
  const [month, setMonth] = useState(defaultMonth);
  const [labourers, setLabourers] = useState([]);
  const [payrolls, setPayrolls] = useState([]);
  const [rates, setRates] = useState([]);
  const [adjustments, setAdjustments] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const { start: monthStart, end: monthEnd } = getMonthDates(month);

  const loadData = useCallback(async () => {
    setLoading(true);
    setMessage("");

    try {
      const results = await Promise.all([
        supabase
          .from("labourers")
          .select("*")
          .eq("is_active", true)
          .order("full_name"),

        supabase
          .from("wage_rates")
          .select("*")
          .lte("effective_from", monthEnd)
          .order("effective_from", { ascending: false }),

        supabase
          .from("attendance")
          .select("*")
          .gte("attendance_date", monthStart)
          .lte("attendance_date", monthEnd),

        supabase
          .from("payroll_adjustments")
          .select("*")
          .gte("adjustment_date", monthStart)
          .lte("adjustment_date", monthEnd),

        supabase
          .from("payroll")
          .select("*")
          .eq("payroll_month", monthStart),
      ]);

      const failed = results.find((result) => result.error);
      if (failed) throw failed.error;

      setLabourers(results[0].data || []);
      setRates(results[1].data || []);
      setAttendance(results[2].data || []);
      setAdjustments(results[3].data || []);
      setPayrolls(results[4].data || []);

      const payrollIds = (results[4].data || []).map((row) => row.id);

      if (payrollIds.length > 0) {
        const paymentResult = await supabase
          .from("payroll_payments")
          .select("*")
          .in("payroll_id", payrollIds)
          .order("payment_date", { ascending: false });

        if (paymentResult.error) throw paymentResult.error;
        setPayments(paymentResult.data || []);
      } else {
        setPayments([]);
      }
    } catch (error) {
      setMessage(`Could not load payroll data: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }, [monthStart, monthEnd]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadData();
    }, 0);
    return () => clearTimeout(timer);
  }, [loadData]);

  // Keep only the latest applicable rate for each labourer.
  const latestRates = useMemo(() => {
    const map = new Map();

    [...rates]
      .sort(
        (a, b) =>
          String(b.effective_from).localeCompare(String(a.effective_from))
      )
      .forEach((rate) => {
        if (!map.has(rate.labourer_id)) {
          map.set(rate.labourer_id, rate);
        }
      });

    return map;
  }, [rates]);

  const calculations = useMemo(() => {
    return labourers.map((labourer) => {
      const rate = latestRates.get(labourer.id);
      const dailyWage = Number(rate?.daily_wage || 0);
      const hourlyRate = Number(rate?.overtime_hourly_rate || 0);

      const records = attendance.filter(
        (record) => record.labourer_id === labourer.id
      );

      const workedDays = records.reduce((sum, record) => {
        if (record.status === "present") return sum + 1;
        if (record.status === "half_day") return sum + 0.5;
        return sum;
      }, 0);

      const overtimeHours = records.reduce(
        (sum, record) => sum + Number(record.overtime_hours || 0),
        0
      );

      const dailyTotal = workedDays * dailyWage;
      const overtimeTotal = overtimeHours * hourlyRate;

      const labourerAdjustments = adjustments.filter(
        (adjustment) => adjustment.labourer_id === labourer.id
      );

      const advance = labourerAdjustments
        .filter((a) => a.adjustment_type === "advance")
        .reduce((sum, a) => sum + Number(a.amount || 0), 0);

      const deductions = labourerAdjustments
        .filter((a) => a.adjustment_type === "deduction")
        .reduce((sum, a) => sum + Number(a.amount || 0), 0);

      const bonus = labourerAdjustments
        .filter((a) => a.adjustment_type === "bonus")
        .reduce((sum, a) => sum + Number(a.amount || 0), 0);

      // Advances and deductions reduce salary; bonuses increase it.
      const adjustmentTotal = advance + deductions - bonus;
      const finalSalary = Math.max(
        0,
        dailyTotal + overtimeTotal - adjustmentTotal
      );

      const existing = payrolls.find(
        (record) => record.labourer_id === labourer.id
      );

      const paid = existing
        ? payments
            .filter((payment) => payment.payroll_id === existing.id)
            .reduce((sum, payment) => sum + Number(payment.amount || 0), 0)
        : 0;

      const savedSalary = existing
        ? Number(existing.final_salary || 0)
        : finalSalary;

      return {
        labourer,
        rate,
        workedDays,
        overtimeHours,
        dailyTotal,
        overtimeTotal,
        advance,
        deductions,
        bonus,
        adjustmentTotal,
        finalSalary,
        existing,
        paid,
        balance: Math.max(0, savedSalary - paid),
      };
    });
  }, [labourers, latestRates, attendance, adjustments, payrolls, payments]);

  async function addMissingDefaultRates() {
    const missing = calculations.filter((item) => !item.rate);

    if (missing.length === 0) {
      setMessage("All active labourers already have wage rates.");
      return;
    }

    const confirmed = window.confirm(
      `Add default rates for ${missing.length} labourer(s)?\n\nDaily wage: ₹500\nOvertime: ₹30 per hour\nEffective from: ${monthStart}`
    );

    if (!confirmed) return;

    setBusy(true);
    setMessage("");

    try {
      const rows = missing.map((item) => ({
        labourer_id: item.labourer.id,
        daily_wage: DEFAULT_DAILY_WAGE,
        overtime_hourly_rate: DEFAULT_OVERTIME_RATE,
        effective_from: monthStart,
      }));

      const { error } = await supabase.from("wage_rates").insert(rows);

      if (error) throw error;

      setMessage("Default wage rates added successfully.");
      await loadData();
    } catch (error) {
      setMessage(`Could not add wage rates: ${error.message}`);
    } finally {
      setBusy(false);
    }
  }

  async function generatePayroll(item) {
    if (!item.rate) {
      setMessage(`Add a wage rate for ${item.labourer.full_name} first.`);
      return;
    }

    if (item.existing && item.existing.status !== "draft") {
      setMessage(
        "This payroll is already approved or paid and cannot be regenerated."
      );
      return;
    }

    setBusy(true);
    setMessage("");

    try {
      const payload = {
        labourer_id: item.labourer.id,
        payroll_month: monthStart,
        total_worked_days: item.workedDays,
        daily_wage_total: item.dailyTotal,
        overtime_hours: item.overtimeHours,
        overtime_total: item.overtimeTotal,
        adjustments_total: item.adjustmentTotal,
        final_salary: item.finalSalary,
        status: "draft",
      };

      let result;

      if (item.existing) {
        result = await supabase
          .from("payroll")
          .update(payload)
          .eq("id", item.existing.id)
          .select()
          .single();
      } else {
        result = await supabase
          .from("payroll")
          .insert(payload)
          .select()
          .single();
      }

      if (result.error) throw result.error;

      setMessage(`Draft salary saved for ${item.labourer.full_name}.`);
      await loadData();
    } catch (error) {
      setMessage(`Could not save payroll: ${error.message}`);
    } finally {
      setBusy(false);
    }
  }

  async function approvePayroll(item) {
    if (!item.existing || item.existing.status !== "draft") return;

    if (
      !window.confirm(
        `Approve ${item.labourer.full_name}'s salary of ${money(
          item.existing.final_salary
        )}?`
      )
    ) {
      return;
    }

    setBusy(true);
    setMessage("");

    try {
      const { data, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;

      const { error } = await supabase
        .from("payroll")
        .update({
          status: "approved",
          approved_by: data.user?.id,
          approved_at: new Date().toISOString(),
        })
        .eq("id", item.existing.id)
        .eq("status", "draft");

      if (error) throw error;

      setMessage("Payroll approved.");
      await loadData();
    } catch (error) {
      setMessage(`Could not approve payroll: ${error.message}`);
    } finally {
      setBusy(false);
    }
  }

  async function recordPayment(item) {
    if (!item.existing || item.existing.status === "draft") {
      setMessage("Approve the payroll before recording a payment.");
      return;
    }

    if (item.balance <= 0) {
      setMessage("There is no remaining balance to pay.");
      return;
    }

    const amountText = window.prompt(
      `Remaining balance: ${money(item.balance)}\nEnter payment amount:`
    );

    if (amountText === null) return;

    const amount = Number(amountText);

    if (
      !Number.isFinite(amount) ||
      amount <= 0 ||
      amount > item.balance
    ) {
      setMessage(
        "Enter an amount greater than zero and no more than the remaining balance."
      );
      return;
    }

    const method = window.prompt(
      "Payment method: cash, bank_transfer, upi, or other",
      "cash"
    );

    if (method === null) return;

    const paymentMethod = method.trim().toLowerCase();
    const allowedMethods = ["cash", "bank_transfer", "upi", "other"];

    if (!allowedMethods.includes(paymentMethod)) {
      setMessage("Invalid payment method.");
      return;
    }

    setBusy(true);
    setMessage("");

    try {
      const { data, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;

      const { error } = await supabase.from("payroll_payments").insert({
        payroll_id: item.existing.id,
        amount,
        payment_date: new Date().toLocaleDateString("en-CA"),
        payment_method: paymentMethod,
        recorded_by: data.user?.id,
      });

      if (error) throw error;

      const newPaid = item.paid + amount;

      if (newPaid >= Number(item.existing.final_salary)) {
        const { error: statusError } = await supabase
          .from("payroll")
          .update({ status: "paid" })
          .eq("id", item.existing.id);

        if (statusError) throw statusError;
      }

      setMessage("Payment recorded successfully.");
      await loadData();
    } catch (error) {
      setMessage(`Could not record payment: ${error.message}`);
    } finally {
      setBusy(false);
    }
  }

  const totalSalary = calculations.reduce(
    (sum, item) =>
      sum +
      (item.existing
        ? Number(item.existing.final_salary || 0)
        : item.finalSalary),
    0
  );

  const totalPaid = calculations.reduce((sum, item) => sum + item.paid, 0);
  const totalBalance = Math.max(0, totalSalary - totalPaid);
  const missingRates = calculations.filter((item) => !item.rate).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Monthly Salary</h1>
          <p className="text-sm text-stone-500">
            Wages, overtime, adjustments and payments
          </p>
        </div>

        <label className="text-sm font-medium text-stone-700">
          Payroll month
          <input
            type="month"
            value={month}
            onChange={(event) => setMonth(event.target.value)}
            className="mt-1 block rounded-lg border border-stone-300 bg-white px-3 py-2"
          />
        </label>
      </div>

      {message && (
        <div className="rounded-lg border border-stone-200 bg-stone-50 p-3 text-sm text-stone-700">
          {message}
        </div>
      )}

      {!loading && missingRates > 0 && (
        <div className="flex flex-col gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-amber-900">
              {missingRates} labourer(s) have no wage rate
            </p>
            <p className="text-sm text-amber-800">
              Default rate: ₹500 per day and ₹30 per overtime hour.
            </p>
          </div>

          <button
            type="button"
            disabled={busy}
            onClick={addMissingDefaultRates}
            className="rounded-lg bg-amber-800 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
          >
            Add Missing Default Rates
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-stone-200 bg-white p-4">
          <p className="text-sm text-stone-500">Monthly salary total</p>
          <p className="mt-2 text-xl font-bold text-stone-800">
            {money(totalSalary)}
          </p>
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-4">
          <p className="text-sm text-stone-500">Total paid</p>
          <p className="mt-2 text-xl font-bold text-stone-800">
            {money(totalPaid)}
          </p>
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-4">
          <p className="text-sm text-stone-500">Remaining balance</p>
          <p className="mt-2 text-xl font-bold text-stone-800">
            {money(totalBalance)}
          </p>
        </div>
      </div>

      {loading ? (
        <p className="text-stone-500">Loading payroll data...</p>
      ) : calculations.length === 0 ? (
        <div className="rounded-xl border border-stone-200 bg-white p-6 text-stone-500">
          No active labourers found. Add labourers first.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
          <table className="w-full min-w-[1200px] text-left text-sm">
            <thead className="bg-stone-100 text-stone-600">
              <tr>
                <th className="p-3">Labourer</th>
                <th className="p-3">Worked days</th>
                <th className="p-3">Daily wages</th>
                <th className="p-3">Overtime</th>
                <th className="p-3">Adjustments</th>
                <th className="p-3">Final salary</th>
                <th className="p-3">Paid</th>
                <th className="p-3">Balance</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {calculations.map((item) => {
                const finalSalary = item.existing
                  ? Number(item.existing.final_salary || 0)
                  : item.finalSalary;

                return (
                  <tr
                    key={item.labourer.id}
                    className="border-t border-stone-100"
                  >
                    <td className="p-3 font-medium text-stone-800">
                      {item.labourer.full_name}
                      {!item.rate && (
                        <p className="text-xs text-red-600">No wage rate</p>
                      )}
                    </td>

                    <td className="p-3">{item.workedDays}</td>
                    <td className="p-3">{money(item.dailyTotal)}</td>

                    <td className="p-3">
                      {item.overtimeHours} h
                      <p className="text-xs text-stone-500">
                        {money(item.overtimeTotal)}
                      </p>
                    </td>

                    <td className="p-3">
                      {money(item.adjustmentTotal)}
                      <p className="text-xs text-stone-500">
                        Advance: {money(item.advance)}
                      </p>
                      <p className="text-xs text-stone-500">
                        Deductions: {money(item.deductions)}
                      </p>
                      <p className="text-xs text-stone-500">
                        Bonus: {money(item.bonus)}
                      </p>
                    </td>

                    <td className="p-3 font-semibold">
                      {money(finalSalary)}
                    </td>
                    <td className="p-3">{money(item.paid)}</td>
                    <td className="p-3">{money(item.balance)}</td>

                    <td className="p-3">
                      <span className="rounded-full bg-stone-100 px-2 py-1 text-xs">
                        {item.existing?.status || "Not generated"}
                      </span>
                    </td>

                    <td className="space-y-2 p-3">
                      <button
                        type="button"
                        disabled={
                          busy ||
                          !item.rate ||
                          item.existing?.status === "approved" ||
                          item.existing?.status === "paid"
                        }
                        onClick={() => generatePayroll(item)}
                        className="block rounded-lg bg-stone-800 px-3 py-2 text-xs font-medium text-white disabled:opacity-40"
                      >
                        {item.existing ? "Update draft" : "Generate draft"}
                      </button>

                      {item.existing?.status === "draft" && (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => approvePayroll(item)}
                          className="block rounded-lg border border-stone-300 px-3 py-2 text-xs disabled:opacity-40"
                        >
                          Approve
                        </button>
                      )}

                      {item.existing &&
                        item.existing.status !== "draft" &&
                        item.existing.status !== "paid" && (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => recordPayment(item)}
                            className="block rounded-lg border border-stone-300 px-3 py-2 text-xs disabled:opacity-40"
                          >
                            Record payment
                          </button>
                        )}

                      {item.existing?.status === "paid" && (
                        <span className="text-xs text-green-700">
                          Fully paid
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="rounded-xl border border-stone-200 bg-white p-5">
        <h2 className="text-lg font-semibold text-stone-800">
          How salary is calculated
        </h2>
        <p className="mt-2 text-sm text-stone-600">
          Final salary = daily wages + overtime + bonus − advances − deductions.
        </p>
        <p className="mt-1 text-sm text-stone-600">
          Full day = ₹500; half day = ₹250; overtime = ₹30 per hour.
        </p>
        <p className="mt-1 text-sm text-stone-500">
          Generate a draft to save the calculated salary. Approve it before
          recording payments.
        </p>
      </div>
    </div>
  );
}

