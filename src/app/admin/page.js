import { cookies } from "next/headers";
import AdminLogin from "./AdminLogin";
import clientPromise from "@/lib/mongodb";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get("court_admin_session")?.value === "true";

  if (!isAuthenticated) {
    return <AdminLogin />;
  }

  // 1. Connect to the database directly on the server
  const client = await clientPromise;
  const db = client.db("court_of_affections");
  
  // 2. Fetch pending petitions, sorting by newest first
  const petitions = await db
    .collection("petitions")
    .find({ status: "pending" })
    .sort({ submittedAt: -1 })
    .toArray();

  return (
    <div className="col-root">
      <div className="col-sheet">
        <h2 className="col-h3 col-h3-center">Chambers of Judge Lee Que</h2>
        <p className="col-body col-center">Pending Petitions</p>
        
        {petitions.length === 0 ? (
          <p className="col-body col-center col-fineprint">The docket is clear.</p>
        ) : (
          <div style={{ marginTop: "24px" }}>
            {petitions.map((p) => (
              <div key={p._id.toString()} style={{ borderBottom: "1px dashed #C9C4B4", padding: "20px 0" }}>
                <p className="col-caseno" style={{ margin: "0 0 8px" }}>
                  {p.name || "Anonymous Petitioner"} <br/>
                  <span style={{ color: "#6E6A5C", fontSize: "12px", fontStyle: "italic" }}>Sketch: {p.look}</span>
                </p>
                <p className="col-body">"{p.story}"</p>
                <p className="col-fineprint" style={{ textAlign: "left", margin: 0 }}>
                  Filed: {p.submittedAt.toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}