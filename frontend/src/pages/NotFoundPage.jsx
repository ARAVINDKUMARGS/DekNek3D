import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <section className="card mx-auto max-w-lg p-8 text-center">
      <h1 className="font-display text-4xl text-ink">404</h1>
      <p className="mt-3 text-ink/70">This page does not exist.</p>
      <Link to="/dashboard" className="btn-primary mt-6 inline-flex">
        Back to dashboard
      </Link>
    </section>
  );
};

export default NotFoundPage;
