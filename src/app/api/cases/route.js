import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function POST(request) {
  // 1. Verify the Judge is on the bench
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get("court_admin_session")?.value === "true";
  
  if (!isAuthenticated) {
    return NextResponse.json({ error: "Unauthorized access to chambers." }, { status: 401 });
  }

  try {
    const { petitionId, caseData } = await request.json();

    // 2. Connect to the registry
    const client = await clientPromise;
    const db = client.db("court_of_affections");

    // 3. Insert the final judgment into the public cases collection
    await db.collection("cases").insertOne(caseData);

    // 4. Mark the original petition as published and clear the draft
    await db.collection("petitions").updateOne(
      { _id: new ObjectId(petitionId) },
      { 
        $set: { status: "published" },
        $unset: { draftCase: "" } // Cleans up the database space
      }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Publishing Error:", error);
    return NextResponse.json({ error: "Failed to hand down judgment." }, { status: 500 });
  }
}