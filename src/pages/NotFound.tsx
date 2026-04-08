import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="text-center">
        <h1 className="font-serif-display text-5xl text-foreground">404</h1>
        <p className="mt-2 font-sans-body text-muted-foreground">
          Cette page n'existe pas.
        </p>
        <Link
          to="/"
          className="btn-cta mt-6 px-6 py-3 text-sm font-medium"
        >
          Retour à l'accueil
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
