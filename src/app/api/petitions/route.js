import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    // 1. Parse the incoming JSON sent by the frontend
    const body = await request.json();
    const { name, look, story } = body;

    // 2. Validate the data (never trust the client completely, you know users mos)
    if (!story || story.trim() === "") {
      return NextResponse.json(
        { error: "Statement of facts is required." }, 
        { status: 400 }
      );
    }

    // 3. Connect to the database via our cached client
    const client = await clientPromise;
    // You can name the database whatever you like here; Mongo will create it dynamically
    const db = client.db("court_of_affections"); 

    // 4. Insert the document into the 'petitions' collection
    const result = await db.collection("petitions").insertOne({
      name: name.trim(),
      look: look.trim(),
      story: story.trim(),
      status: "pending", // We add this so the Admin can filter out "reviewed" cases later
      submittedAt: new Date(),
    });

    // 5. Respond back to the frontend with a 201 Created status
    return NextResponse.json({ success: true, id: result.insertedId }, { status: 201 });
    
  } catch (error) {
    console.error("Petition filing failed:", error);
    return NextResponse.json(
      { error: "The Registry is currently unavailable." }, 
      { status: 500 }
    );
  }
}