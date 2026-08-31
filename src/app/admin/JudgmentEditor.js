"use client";

import { useState } from "react";

const STANDARD_HEADINGS = [
  "Introduction",
  "Jurisdiction of the Court",
  "Issues before the Court",
  "Rule of Law",
  "Analysis",
  "Ratio Decidendi",
  "Obiter Dictum",
  "Jurisdictional Note",
  "Conclusion",
  "Order",
  "Postscript",
  "Custom..."
];

export default function JudgmentEditor({ petition, onCancel }) {
  const [isSaving, setIsSaving] = useState(false);
  
  // Initialize with the dynamic skeleton or existing draft
  const [draft, setDraft] = useState(petition.draftCase || {
    no: `CoA ${new Date().getMonth() + 1}/${new Date().getFullYear()}`,
    parties: [petition.name || "Anonymous", "Defendant"],
    charge: "",
    heardOn: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
    facts: [petition.story], // Pre-fill facts with their submitted story
    issues: [""],
    judgment: {
      deliveredOn: "",
      sections: [
        { heading: "Introduction", paras: [""] },
        { heading: "Jurisdiction of the Court", paras: [""] },
        { heading: "Analysis", paras: [""] }
      ],
      orderIntro: "Accordingly, it is ordered that:",
      order: [""],
      stamp: "GUILTY OF LEADING ON",
      stampTone: "guilty",
      closing: "Judgment accordingly. · Lee Que, Judge of the Court of Affections",
      verse: [""]
    }
  });

  // --- State Handlers for Deeply Nested Arrays ---

  const updateFact = (index, text) => {
    const newFacts = [...draft.facts];
    newFacts[index] = text;
    setDraft({ ...draft, facts: newFacts });
  };
  const addFact = () => setDraft({ ...draft, facts: [...draft.facts, ""] });
  const removeFact = (index) => setDraft({ ...draft, facts: draft.facts.filter((_, i) => i !== index) });

  const updateSection = (sIndex, field, value) => {
    const newSections = [...draft.judgment.sections];
    newSections[sIndex] = { ...newSections[sIndex], [field]: value };
    setDraft({ ...draft, judgment: { ...draft.judgment, sections: newSections } });
  };

  const updatePara = (sIndex, pIndex, text) => {
    const newSections = [...draft.judgment.sections];
    newSections[sIndex].paras[pIndex] = text;
    setDraft({ ...draft, judgment: { ...draft.judgment, sections: newSections } });
  };

  const addPara = (sIndex) => {
    const newSections = [...draft.judgment.sections];
    newSections[sIndex].paras.push("");
    setDraft({ ...draft, judgment: { ...draft.judgment, sections: newSections } });
  };

  const addSection = () => {
    setDraft({
      ...draft,
      judgment: {
        ...draft.judgment,
        sections: [...draft.judgment.sections, { heading: "New Section", paras: [""] }]
      }
    });
  };

  // --- API Calls ---

  const handleSaveDraft = async () => {
    setIsSaving(true);
    try {
      await fetch(`/api/petitions/${petition._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ draftCase: draft }),
      });
      alert("Draft saved to chambers.");
    } catch (err) {
      alert("Error saving draft.");
    } finally {
      setIsSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!confirm("Are you sure? This will seal the judgment and publish it to the live docket.")) return;
    
    // We update the deliveredOn date to right now just before publishing
    const finalDraft = { 
      ...draft, 
      judgment: { 
        ...draft.judgment, 
        deliveredOn: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) 
      } 
    };

    try {
      await fetch('/api/cases', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ petitionId: petition._id, caseData: finalDraft }),
      });
      alert("Judgment Handed Down.");
      window.location.reload();
    } catch (err) {
      alert("Error publishing judgment.");
    }
  };

  return (
    <div className="col-form" style={{ maxWidth: "100%", marginTop: "24px", padding: "20px", border: "1px solid #C9C4B4", background: "#FFFFFF" }}>
      <div className="col-file-toolbar">
        <button className="col-back" onClick={onCancel}>← Back to Pending Petitions</button>
        <div>
          <button className="col-btn col-btn-ghost" onClick={handleSaveDraft} disabled={isSaving} style={{ marginRight: "10px" }}>
            {isSaving ? "Saving..." : "Save Draft"}
          </button>
          <button className="col-btn" onClick={handlePublish}>Publish Judgment</button>
        </div>
      </div>

      <h3 className="col-h3 col-h3-center" style={{ marginTop: "10px" }}>Drafting: {draft.parties[0]} v {draft.parties[1]}</h3>

      {/* CASE METADATA */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "24px" }}>
        <label className="col-label-input">Case No.<input className="col-input" value={draft.no} onChange={e => setDraft({...draft, no: e.target.value})} /></label>
        <label className="col-label-input">Charge<input className="col-input" value={draft.charge} onChange={e => setDraft({...draft, charge: e.target.value})} /></label>
        <label className="col-label-input">Plaintiff<input className="col-input" value={draft.parties[0]} onChange={e => setDraft({...draft, parties: [e.target.value, draft.parties[1]]})} /></label>
        <label className="col-label-input">Defendant<input className="col-input" value={draft.parties[1]} onChange={e => setDraft({...draft, parties: [draft.parties[0], e.target.value]})} /></label>
      </div>

      <div className="col-rule"></div>

      {/* STATEMENT OF FACTS */}
      <h4 className="col-h4">Statement of Facts</h4>
      {draft.facts.map((fact, fIndex) => (
        <div key={fIndex} style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
          <span className="col-para-no" style={{ marginTop: "14px" }}>[{fIndex + 1}]</span>
          <textarea className="col-input col-textarea" rows={3} style={{ flex: 1 }} value={fact} onChange={(e) => updateFact(fIndex, e.target.value)} />
          <button className="col-back" style={{ color: "#A61B29" }} onClick={() => removeFact(fIndex)}>✕</button>
        </div>
      ))}
      <button className="col-btn col-btn-ghost" onClick={addFact} style={{ fontSize: "12px", padding: "8px 16px" }}>+ Add Fact</button>

      <div className="col-rule"></div>

      {/* JUDGMENT SECTIONS */}
      <h4 className="col-h4">Judgment Sections</h4>
      {draft.judgment.sections.map((section, sIndex) => (
        <div key={sIndex} style={{ background: "#F5F2E7", padding: "16px", marginBottom: "16px", border: "1px solid #E4E0D2" }}>
          <div style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
            <select 
              className="col-input" 
              value={STANDARD_HEADINGS.includes(section.heading) ? section.heading : "Custom..."}
              onChange={(e) => updateSection(sIndex, "heading", e.target.value === "Custom..." ? "" : e.target.value)}
            >
              {STANDARD_HEADINGS.map(h => <option key={h} value={h}>{h}</option>)}
            </select>
            {!STANDARD_HEADINGS.includes(section.heading) && (
               <input className="col-input" style={{ flex: 1 }} placeholder="Custom Heading..." value={section.heading} onChange={(e) => updateSection(sIndex, "heading", e.target.value)} />
            )}
          </div>

          {section.paras.map((para, pIndex) => (
            <div key={pIndex} style={{ display: "flex", gap: "10px", marginBottom: "10px", paddingLeft: "20px" }}>
              <span className="col-para-no" style={{ marginTop: "14px" }}>¶</span>
              <textarea className="col-input col-textarea" rows={3} style={{ flex: 1 }} value={para} onChange={(e) => updatePara(sIndex, pIndex, e.target.value)} />
            </div>
          ))}
          <button className="col-back" onClick={() => addPara(sIndex)} style={{ paddingLeft: "20px" }}>+ Add Paragraph</button>
        </div>
      ))}
      <button className="col-btn col-btn-ghost" onClick={addSection} style={{ fontSize: "12px", padding: "8px 16px" }}>+ Add Section</button>

      <div className="col-rule"></div>

      {/* FINAL STAMP & METADATA */}
      <h4 className="col-h4">Verdict & Stamp</h4>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "24px" }}>
        <label className="col-label-input">Rubber Stamp Text<input className="col-input" value={draft.judgment.stamp} onChange={e => setDraft({...draft, judgment: {...draft.judgment, stamp: e.target.value}})} /></label>
        <label className="col-label-input">Stamp Ink Tone
          <select className="col-input" value={draft.judgment.stampTone} onChange={e => setDraft({...draft, judgment: {...draft.judgment, stampTone: e.target.value}})}>
            <option value="guilty">Red (Guilty/Dismissed)</option>
            <option value="declared">Blue (Declared/Neutral)</option>
            <option value="closed">Grey (Reserved/Closed)</option>
          </select>
        </label>
      </div>
    </div>
  );
}