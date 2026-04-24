const AuthForm = ({
  title,
  subtitle,
  values,
  errors,
  loading,
  onChange,
  onSubmit,
  submitLabel,
  includeName = false,
  footer
}) => {
  return (
    <section className="card mx-auto w-full max-w-md p-8">
      <h1 className="font-display text-3xl text-ink">{title}</h1>
      <p className="mt-2 text-sm text-ink/70">{subtitle}</p>

      <form className="mt-6 space-y-4" onSubmit={onSubmit} noValidate>
        {includeName ? (
          <label className="block">
            <span className="label">Name</span>
            <input
              name="name"
              type="text"
              value={values.name}
              onChange={onChange}
              className="input"
              placeholder="Your full name"
              autoComplete="name"
            />
            {errors.name ? <p className="error-text">{errors.name}</p> : null}
          </label>
        ) : null}

        <label className="block">
          <span className="label">Email</span>
          <input
            name="email"
            type="email"
            value={values.email}
            onChange={onChange}
            className="input"
            placeholder="you@example.com"
            autoComplete="email"
          />
          {errors.email ? <p className="error-text">{errors.email}</p> : null}
        </label>

        <label className="block">
          <span className="label">Password</span>
          <input
            name="password"
            type="password"
            value={values.password}
            onChange={onChange}
            className="input"
            placeholder="At least 8 characters"
            autoComplete="current-password"
          />
          {errors.password ? <p className="error-text">{errors.password}</p> : null}
        </label>

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? "Please wait..." : submitLabel}
        </button>
      </form>

      {footer ? <div className="mt-5 text-sm text-ink/70">{footer}</div> : null}
    </section>
  );
};

export default AuthForm;
