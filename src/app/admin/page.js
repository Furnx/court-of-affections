import { cookies } from "next/headers";
import AdminLogin from "./AdminLogin";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get("court_admin_session")?.value === "true";

  if (!isAuthenticated) {
    return <AdminLogin />;
  }

  // We will build the actual dashboard fetching logic here next
  return (
    <div className="col-root">
      <div className="col-sheet">
        <h2 className="col-h3 col-h3-center">Chambers of Judge Lee Que</h2>
        <p className="col-body col-center">Authentication successful. The docket will go here.</p>
      </div>
    </div>
  );
}