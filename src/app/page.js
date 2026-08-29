import clientPromise from "@/lib/mongodb";
import CourtClient from "./CourtClient";

export default async function Page() {
  // 1. Securely connect to the database on the server
  const client = await clientPromise;
  const db = client.db("court_of_affections");
  
  // 2. Fetch all cases
  const rawCases = await db.collection("cases").find({}).toArray();
  
  // 3. Serialize the data
  // MongoDB assigns a complex ObjectId to the _id field. We must convert it 
  // to a standard string before passing it across the server/client boundary.
  const cases = rawCases.map(c => ({
    ...c,
    _id: c._id.toString()
  }));

  // 4. Render the UI, passing the data as a prop
  return <CourtClient cases={cases} />;
}