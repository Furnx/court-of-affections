"use client";

import { useState } from "react";
import JudgmentEditor from "./JudgmentEditor";

export default function AdminDashboard({ petitions }) {
  const [activePetition, setActivePetition] = useState(null);

  if (activePetition) {
    return <JudgmentEditor petition={activePetition} onCancel={() => setActivePetition(null)} />;
  }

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
              <div key={p._id} style={{ borderBottom: "1px dashed #C9C4B4", padding: "20px 0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <p className="col-caseno" style={{ margin: "0 0 8px" }}>
                      {p.name || "Anonymous Petitioner"} <br/>
                      <span style={{ color: "#6E6A5C", fontSize: "12px", fontStyle: "italic" }}>Sketch: {p.look}</span>
                    </p>
                    <p className="col-body">"{p.story}"</p>
                    {p.draftCase && <p className="col-fineprint" style={{ color: "#23409F", textAlign: "left", margin: 0 }}>Draft in progress</p>}
                  </div>
                  <button className="col-btn" style={{ padding: "8px 16px", fontSize: "12px" }} onClick={() => setActivePetition(p)}>
                    {p.draftCase ? "Resume Draft" : "Draft Judgment"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}