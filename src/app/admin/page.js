import { cookies } from "next/headers";
import AdminLogin from "./AdminLogin";
import AdminDashboard from "./AdminDashboard";
import clientPromise from "@/lib/mongodb";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get("court_admin_session")?.value === "true";

  if (!isAuthenticated) {
    return <AdminLogin />;
  }

  const client = await clientPromise;
  const db = client.db("court_of_affections");
  
  // Fetch pending petitions (or those with drafts)
  const petitions = await db
    .collection("petitions")
    .find({ status: { $ne: "published" } }) // Hide fully published ones
    .sort({ submittedAt: -1 })
    .toArray();

  // Convert ObjectId to string for Client Components
  const serializedPetitions = petitions.map(p => ({
    ...p,
    _id: p._id.toString()
  }));

  // This is the critical change: no more HTML here, just the component
  return <AdminDashboard petitions={serializedPetitions} />;
}