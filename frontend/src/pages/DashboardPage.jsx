import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import useAuth from "../hooks/useAuth";

const defaultForm = {
  title: "",
  status: "pending",
  scheduledAt: ""
};

const DashboardPage = () => {
  const { user } = useAuth();
  const [form, setForm] = useState(defaultForm);
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadBookings = async () => {
    setLoadingBookings(true);
    setError("");

    try {
      const { data } = await axiosClient.get("/bookings/my");
      setBookings(data.bookings || []);
    } catch (loadError) {
      setError(loadError.response?.data?.message || "Could not load bookings");
    } finally {
      setLoadingBookings(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.title.trim()) {
      setError("Title is required");
      return;
    }

    setSubmitting(true);
    setError("");
    setMessage("");

    try {
      await axiosClient.post("/bookings", {
        title: form.title,
        status: form.status,
        scheduledAt: form.scheduledAt || undefined
      });
      setForm(defaultForm);
      setMessage("Booking created successfully");
      await loadBookings();
    } catch (submitError) {
      setError(submitError.response?.data?.message || "Failed to create booking");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      <article className="card p-6 sm:p-8">
        <p className="pill">Authenticated area</p>
        <h1 className="mt-4 font-display text-3xl text-ink">Dashboard</h1>
        <p className="mt-2 text-ink/75">
          Signed in as <span className="font-semibold text-ink">{user?.name}</span> ({user?.email})
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="label">Booking title</span>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className="input"
              placeholder="Example: Strategy call"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="label">Status</span>
              <select name="status" value={form.status} onChange={handleChange} className="input">
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </label>

            <label className="block">
              <span className="label">Schedule time</span>
              <input
                name="scheduledAt"
                type="datetime-local"
                value={form.scheduledAt}
                onChange={handleChange}
                className="input"
              />
            </label>
          </div>

          <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
            {submitting ? "Saving..." : "Create booking"}
          </button>

          {message ? <p className="text-sm text-emerald-700">{message}</p> : null}
          {error ? <p className="error-text">{error}</p> : null}
        </form>
      </article>

      <article className="card p-6 sm:p-8">
        <h2 className="font-display text-2xl text-ink">Recent bookings</h2>
        {loadingBookings ? <p className="mt-4 text-sm text-ink/65">Loading bookings...</p> : null}

        {!loadingBookings && bookings.length === 0 ? (
          <p className="mt-4 text-sm text-ink/65">No bookings yet. Create your first one.</p>
        ) : null}

        <ul className="mt-4 space-y-3">
          {bookings.map((booking) => (
            <li key={booking._id} className="rounded-2xl border border-ink/10 bg-paper p-4">
              <p className="font-medium text-ink">{booking.title}</p>
              <p className="mt-1 text-sm text-ink/70">Status: {booking.status}</p>
              {booking.scheduledAt ? (
                <p className="text-sm text-ink/70">
                  Scheduled: {new Date(booking.scheduledAt).toLocaleString()}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
};

export default DashboardPage;
