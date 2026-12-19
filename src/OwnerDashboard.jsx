
import { useCallback, useEffect, useState } from "react";
import { supabase } from "./supabase";
import Advances from "./Advances";
import Attendance from "./Attendance";
import Labourers from "./Labourers";
import OwnerLogin from "./components/OwnerLogin";
import Payroll from "./Payroll";

const menuItems = [
  { id: "overview", label: "Dashboard", icon: "🏠" },
  { id: "labourers", label: "Labourers", icon: "👷" },
  { id: "attendance", label: "Daily Attendance", icon: "📅" },
  { id: "advances", label: "Advances & Payments", icon: "💵" },
  { id: "payroll", label: "Monthly Salary", icon: "🧾" },
];

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

function localDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function currentMonthStart() {
  return `${localDateString().slice(0, 7)}-01`;
}

export default function OwnerDashboard() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [activePage, setActivePage] = useState("overview");

  const [stats, setStats] = useState({
    labourers: 0,
    present: 0,
    absent: 0,
    halfDay: 0,
    attendanceLoaded: false,
    pendingSalary: 0,
    payrollLoaded: false,
  });

  const [statsLoading, setStatsLoading] = useState(false);
  const [statsError, setStatsError] = useState("");

  useEffect(() => {
    let mounted = true;

    async function checkSession() {
      const { data, error } = await supabase.auth.getSession();

      if (mounted) {
        setUser(error ? null : data.session?.user ?? null);
        setChecking(false);
      }
    }

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) setUser(session?.user ?? null);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const loadDashboardStats = useCallback(async () => {
    setStatsLoading(true);
    setStatsError("");

    try {
      const today = localDateString();
      const monthStart = currentMonthStart();

      const [
        labourerResult,
        attendanceResult,
        payrollResult,
        paymentResult,
      ] = await Promise.all([
        supabase
          .from("labourers")
          .select("id", { count: "exact", head: true })
          .eq("is_active", true),

        supabase
          .from("attendance")
          .select("status")
          .eq("attendance_date", today),

        supabase
          .from("payroll")
          .select("id, final_salary, status")
          .eq("payroll_month", monthStart)
          .in("status", ["approved", "paid"]),

        supabase
          .from("payroll_payments")
          .select("payroll_id, amount"),
      ]);

      const firstError = [
        labourerResult,
        attendanceResult,
        payrollResult,
        paymentResult,
      ].find((result) => result.error);

      if (firstError) throw firstError.error;

      const attendanceRows = attendanceResult.data || [];
      const payrollRows = payrollResult.data || [];
      const paymentRows = paymentResult.data || [];

      const paidByPayroll = new Map();

      paymentRows.forEach((payment) => {
        const id = payment.payroll_id;
        paidByPayroll.set(
          id,
          (paidByPayroll.get(id) || 0) + Number(payment.amount || 0)
        );
      });

      const pendingSalary = payrollRows.reduce((total, payroll) => {
        const finalSalary = Number(payroll.final_salary || 0);
        const paid = paidByPayroll.get(payroll.id) || 0;

        return total + Math.max(0, finalSalary - paid);
      }, 0);

      setStats({
        labourers: labourerResult.count || 0,
        present: attendanceRows.filter((row) => row.status === "present").length,
        absent: attendanceRows.filter((row) => row.status === "absent").length,
        halfDay: attendanceRows.filter((row) => row.status === "half_day").length,
        attendanceLoaded: true,
        pendingSalary,
        payrollLoaded: true,
      });
    } catch (error) {
      setStatsError(error.message || "Could not load dashboard statistics.");
    } finally {
      setStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user && activePage === "overview") {
      const timer = setTimeout(() => {
        loadDashboardStats();
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [user, activePage, loadDashboardStats]);

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert("Could not sign out. Please try again.");
    } else {
      setUser(null);
    }
  }

  if (checking) {
    return (
      <div className="grid min-h-screen place-items-center bg-stone-100">
        Checking login...
      </div>
    );
  }

  if (!user) {
    return <OwnerLogin onLogin={setUser} />;
  }

  const currentPage = menuItems.find((item) => item.id === activePage);

  const cards = [
    {
      title: "Active Labourers",
      value: statsLoading ? "Loading..." : stats.labourers,
      note: "Currently active labour records",
      icon: "👷",
    },
    {
      title: "Today's Attendance",
      value: statsLoading
        ? "Loading..."
        : stats.attendanceLoaded
          ? stats.present + stats.halfDay:
           "—",
      note: stats.attendanceLoaded
        ? `${stats.present} present · ${stats.halfDay} half-day · ${stats.absent} absent`
        : "Attendance data unavailable",
      icon: "📅",
    },
    {
      title: "Pending Salary",
      value: statsLoading
        ? "Loading..."
        : stats.payrollLoaded
          ? money(stats.pendingSalary)
          : "—",
      note: "Unpaid balance for this month’s approved payroll",
      icon: "💰",
    },
  ];

  return (
    <div className="min-h-screen bg-stone-100 text-stone-800">
      <header className="bg-[#4b2e1b] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <div>
            <p className="text-sm text-amber-200">Helly Food Products</p>
            <h1 className="mt-1 text-xl font-bold sm:text-2xl">
              Labour Management
            </h1>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border border-white/30 px-4 py-2 text-sm font-semibold hover:bg-white/10"
          >
            Sign Out
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 md:grid-cols-[230px_1fr]">
        <aside className="h-fit rounded-xl bg-white p-3 shadow-sm">
          <p className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-stone-400">
            Main Menu
          </p>

          <nav className="grid grid-cols-2 gap-2 md:grid-cols-1">
            {menuItems.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => setActivePage(item.id)}
                className={`rounded-lg px-3 py-3 text-left text-sm font-medium transition ${
                  activePage === item.id
                    ? "bg-amber-100 text-amber-950"
                    : "text-stone-600 hover:bg-stone-100"
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="min-w-0">
          <div className="mb-6">
            <p className="text-sm text-stone-500">Welcome back</p>
            <h2 className="mt-1 text-2xl font-bold">
              {currentPage?.label ?? "Dashboard"}
            </h2>
            <p className="mt-2 break-all text-sm text-stone-500">
              Signed in as {user.email}
            </p>
          </div>

          {activePage === "overview" && (
            <>
              {statsError && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  {statsError}
                  <button
                    type="button"
                    onClick={loadDashboardStats}
                    className="ml-3 font-semibold underline"
                  >
                    Retry
                  </button>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {cards.map((card) => (
                  <section
                    key={card.title}
                    className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-stone-500">
                        {card.title}
                      </p>
                      <span className="text-2xl">{card.icon}</span>
                    </div>

                    <p className="mt-4 text-3xl font-bold">
                      {card.value}
                    </p>

                    <p className="mt-2 text-xs text-stone-500">
                      {card.note}
                    </p>
                  </section>
                ))}
              </div>

              <section className="mt-6 rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-bold">Quick Actions</h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  Manage labourers, mark daily attendance, record advances,
                  and calculate monthly salaries from one place.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  {menuItems
                    .filter((item) => item.id !== "overview")
                    .map((item) => (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => setActivePage(item.id)}
                        className="rounded-lg bg-amber-900 px-4 py-3 text-sm font-semibold text-white hover:bg-amber-800"
                      >
                        {item.icon} {item.label}
                      </button>
                    ))}
                </div>

                <button
                  type="button"
                  onClick={loadDashboardStats}
                  disabled={statsLoading}
                  className="mt-4 rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium hover:bg-stone-50 disabled:opacity-50"
                >
                  {statsLoading ? "Refreshing..." : "Refresh Dashboard"}
                </button>
              </section>
            </>
          )}

          {activePage === "labourers" && <Labourers />}
          {activePage === "attendance" && <Attendance />}
          {activePage === "advances" && <Advances />}
          {activePage === "payroll" && <Payroll />}
        </main>
      </div>

      <footer className="py-6 text-center text-xs text-stone-400">
        Helly Food Products · Internal Staff Dashboard
      </footer>
    </div>
  );
}
