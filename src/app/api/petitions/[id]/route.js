import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function PATCH(request, { params }) {
  // 1. Verify the Judge is on the bench
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get("court_admin_session")?.value === "true";
  
  if (!isAuthenticated) {
    return NextResponse.json({ error: "Unauthorized access to chambers." }, { status: 401 });
  }

  try {
    const { id } = await params; // Captures the petition ID from the URL
    const { draftCase } = await request.json();

    // 2. Connect to the registry
    const client = await clientPromise;
    const db = client.db("court_of_affections");

    // 3. Attach the draft to the petition document
    await db.collection("petitions").updateOne(
      { _id: new ObjectId(id) },
      { $set: { draftCase } }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Draft Save Error:", error);
    return NextResponse.json({ error: "Failed to save draft." }, { status: 500 });
  }
}