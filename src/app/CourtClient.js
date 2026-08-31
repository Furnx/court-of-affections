"use client"

import { useState, useEffect, useRef } from "react";

/* THE COURT OF AFFECTIONS — Judge Lee Que presiding
   Aesthetic: real court filing bundle. Paper white, typewriter body,
   Elizabethan display serif, red rubber stamps, blue ballpoint marginalia. */

/* HOW TO HAND DOWN A JUDGMENT
   When Judge Lee Que has written a judgment, replace `judgment: null` with:
   judgment: {
     deliveredOn: "15 July 2026",
     sections: [
       { heading: "Introduction", paras: ["Each string is one numbered paragraph."] },
       { heading: "Analysis", paras: ["Use any headings the judgment needs.", "On the Hoodie, Finding, whatever the Court pleases."] },
     ],
     order: [
       "Each string is one numbered item of the Order.",
       "The Registrar is directed to close this file permanently.",
     ],
     stamp: "GUILTY OF LEADING ON",   // the rubber stamp text
     stampTone: "guilty",              // "guilty" (red) | "declared" (blue) | "closed" (grey)
     verse: ["optional closing words.", "leave out entirely if the judgment ends in prose."],
   },
*/

const STAMP_COLORS = {
  guilty: "#A61B29",
  declared: "#23409F",
  closed: "#3D3A31",
};

function Seal() {
  return (
    <div className="col-seal" aria-hidden="true">
      <svg viewBox="0 0 120 120" style={{ width: "96px", height: "96px", flex: "0 0 auto" }}>
        <defs>
          <path id="sealArc" d="M 16 60 A 44 44 0 0 1 104 60" />
        </defs>
        <circle cx="60" cy="60" r="56" fill="none" stroke="#A61B29" strokeWidth="2.5" />
        <circle cx="60" cy="60" r="46" fill="none" stroke="#A61B29" strokeWidth="1" />
        <text fill="#A61B29" fontSize="8.5" letterSpacing="0.5" fontFamily="'Courier Prime', 'Courier New', monospace">
          <textPath href="#sealArc" startOffset="50%" textAnchor="middle" textLength="126" lengthAdjust="spacingAndGlyphs">THE COURT OF AFFECTIONS</textPath>
        </text>
        <text x="60" y="72" textAnchor="middle" fontSize="28" fill="#A61B29">♥</text>
        <text x="60" y="93" textAnchor="middle" fontSize="10" letterSpacing="2" fill="#A61B29" fontFamily="'Courier Prime', 'Courier New', monospace">EST. 2026</text>
      </svg>
    </div>
  );
}

function Stamp({ text, tone, visible }) {
  return (
    <div
      className={`col-stamp ${visible ? "col-stamp-in" : ""}`}
      style={{ color: STAMP_COLORS[tone], borderColor: STAMP_COLORS[tone] }}
      role="status"
    >
      {text}
    </div>
  );
}

function downloadCase(c) {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const letters = "abcdefghijklmnopqrstuvwxyz";
  const factsStart = 1;
  const para = (n, t) => `<p><span class="no">[${n}]</span> ${esc(t)}</p>`;
  const lettered = (i, t) => `<p><span class="no">(${letters[i]})</span> ${esc(t)}</p>`;

  let judgmentHtml = `<div class="stamp grey">JUDGMENT RESERVED</div>
    <p>The Court has heard the matter and retired to consider. Judgment will be handed down by the Honourable Judge Lee Que in due course.</p>`;
  const selfContained = c.judgment && c.judgment.selfContained;
  if (c.judgment) {
    const j = c.judgment;
    const stampColor = j.stampTone === "declared" ? "#23409F" : j.stampTone === "closed" ? "#3D3A31" : "#A61B29";
    let n = selfContained || j.restartNumbering ? 1 : factsStart + c.facts.length;
    const sectionsHtml = j.sections
      .map((s) => {
        const body = s.paras
          .map((p) => (s.unnumbered ? `<p>${esc(p)}</p>` : para(n++, p)))
          .join("");
        return `<h3>${esc(s.heading)}</h3>${body}`;
      })
      .join("");
    const postscriptHtml = j.postscript
      ? `<h3>${esc(j.postscript.heading)}</h3>${j.postscript.paras.map((p) => `<p>${esc(p)}</p>`).join("")}`
      : "";
    judgmentHtml = `
      <h2 class="jhead">Judgment</h2>
      <p class="coram">LEE QUE J</p>
      ${sectionsHtml}
      <h3>Order</h3>
      <p>${esc(j.orderIntro || "The Court therefore makes the following order:")}</p>
      ${j.order.map((o, i) => `<p><span class="no">${i + 1}.</span> ${esc(o)}</p>`).join("")}
      ${postscriptHtml}
      <div class="stamp" style="color:${stampColor};border-color:${stampColor}">${esc(j.stamp)}</div>
      ${j.verse && j.verse.length ? `<div class="verse"><p class="vt">Closing words of the Court</p>${j.verse.map((l) => `<p class="vl">${esc(l)}</p>`).join("")}</div>` : ""}
      <p class="signoff">${esc(j.closing || "So ordered. ♥ The Honourable Judge Lee Que")}</p>`;
  }

  const html = `<!DOCTYPE html>
<html><head><meta charset="utf-8">
<title>${esc(c.parties[0])} v ${esc(c.parties[1])} · ${esc(c.no)} · The Court of Affections</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&family=IM+Fell+English+SC&family=Courier+Prime:ital,wght@0,400;0,700&display=swap');
  body { font-family: 'Courier Prime', 'Courier New', monospace; color: #16150F; background: #FFF; max-width: 700px; margin: 40px auto; padding: 0 20px; line-height: 1.75; font-size: 14.5px; }
  .kicker { font-size: 11px; letter-spacing: 0.28em; text-transform: uppercase; color: #6E6A5C; text-align: center; }
  h1 { font-family: 'IM Fell English', serif; font-weight: 400; font-size: 34px; text-align: center; margin: 10px 0 6px; }
  h1 em { color: #A61B29; font-style: italic; padding: 0 8px; }
  .rule { border-bottom: 2px solid #16150F; margin: 18px 0; }
  dl { font-size: 13.5px; margin: 0 0 10px; }
  .hn { display: grid; grid-template-columns: 140px 1fr; gap: 12px; padding: 6px 0; border-bottom: 1px solid #E4E0D2; }
  dt { text-transform: uppercase; letter-spacing: 0.1em; font-size: 11px; color: #6E6A5C; }
  dd { margin: 0; }
  h2 { font-family: 'IM Fell English SC', serif; font-weight: 400; font-size: 22px; border-bottom: 1px solid #C9C4B4; padding-bottom: 4px; margin: 28px 0 10px; }
  h2.jhead { text-align: center; border-bottom: 2px solid #16150F; font-size: 26px; letter-spacing: 0.06em; }
  .coram { text-align: center; font-size: 12px; letter-spacing: 0.18em; text-transform: uppercase; margin: 0 0 16px; }
  h3 { font-family: 'IM Fell English SC', serif; font-weight: 400; font-size: 19px; margin: 22px 0 8px; }
  .no { color: #A61B29; font-weight: 700; margin-right: 8px; }
  .stamp { display: inline-block; font-weight: 700; font-size: 26px; letter-spacing: 0.1em; border: 4px double #A61B29; color: #A61B29; padding: 10px 20px; transform: rotate(-6deg); margin: 16px 0; }
  .stamp.grey { color: #3D3A31; border-color: #3D3A31; }
  .verse { border-left: 3px solid #A61B29; padding: 12px 18px; margin: 20px 0; background: #F5F2E7; }
  .vt { font-size: 11px; letter-spacing: 0.24em; text-transform: uppercase; color: #6E6A5C; margin: 0 0 8px; }
  .vl { font-family: 'IM Fell English', serif; font-style: italic; font-size: 18px; margin: 0; }
  .signoff { font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; color: #A61B29; margin-top: 16px; }
  .foot { margin-top: 40px; border-top: 1px solid #C9C4B4; padding-top: 10px; font-size: 11px; letter-spacing: 0.08em; color: #6E6A5C; text-align: center; }
  @media print { body { margin: 10px auto; } }
</style></head><body>
  <p class="kicker">Reported in the Court of Affections · Held at the High Court of Feelings</p>
  <h1>${esc(c.parties[0])} <em>v</em> ${esc(c.parties[1])}</h1>
  <div class="rule"></div>
  <dl>
    <div class="hn"><dt>Case number</dt><dd>${esc(c.no)}</dd></div>
    <div class="hn"><dt>Coram</dt><dd>The Honourable Judge Lee Que</dd></div>
    <div class="hn"><dt>Heard on</dt><dd>${esc(c.heardOn)}</dd></div>
    <div class="hn"><dt>Delivered on</dt><dd>${c.judgment ? esc(c.judgment.deliveredOn) : "Judgment reserved"}</dd></div>
    <div class="hn"><dt>The charge</dt><dd>${esc(c.charge)}</dd></div>
  </dl>
  ${selfContained ? "" : `<h2>Statement of Facts</h2>
  ${c.facts.map((f, i) => para(factsStart + i, f)).join("")}
  ${c.issues && c.issues.length ? `<h2>Issues Before the Court</h2>
  ${c.issues.map((iss, i) => lettered(i, iss)).join("")}` : ""}`}
  ${judgmentHtml}
  <p class="foot">Certified a true copy · The Registrar, Court of Affections · A Lee Que production</p>
</body></html>`;

  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${c.parties[0]}-v-${c.parties[1]}-${c.no.replace(/[ /]/g, "-")}.html`.replace(/\s+/g, "-");
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function CaseFile({ c, onBack, autoOpen }) {
  const [ruled, setRuled] = useState(!!autoOpen);
  const verdictRef = useRef(null);

  useEffect(() => {
    if (ruled && verdictRef.current) {
      verdictRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [ruled]);

  // Continuous paragraph numbering, as in a real reported judgment.
  // Self-contained judgments carry their own facts and number from [1].
  const selfContained = c.judgment && c.judgment.selfContained;
  const factsStart = 1;
  const sectionStarts = [];
  if (c.judgment) {
    let n = selfContained || c.judgment.restartNumbering ? 1 : factsStart + c.facts.length;
    for (const s of c.judgment.sections) {
      sectionStarts.push(n);
      if (!s.unnumbered) n += s.paras.length;
    }
  }
  const letters = "abcdefghijklmnopqrstuvwxyz";

  return (
    <article className="col-file">
      <div className="col-file-toolbar col-noprint">
        <button className="col-back" onClick={onBack}>← back to the docket</button>
        <button className="col-back" onClick={() => downloadCase(c)}>⤓ download certified copy</button>
      </div>

      <header className="col-file-head">
        <p className="col-kicker">Reported in the Court of Affections · Held at the High Court of Feelings</p>
        <h2 className="col-parties">
          <span className="col-party">{c.parties[0]}</span>
          <span className="col-v">v</span>
          <span className="col-party">{c.parties[1]}</span>
        </h2>
        <dl className="col-headnote">
          <div className="col-headnote-row"><dt>Case number</dt><dd>{c.no}</dd></div>
          <div className="col-headnote-row"><dt>Coram</dt><dd>The Honourable Judge Lee Que</dd></div>
          <div className="col-headnote-row"><dt>Heard on</dt><dd>{c.heardOn}</dd></div>
          <div className="col-headnote-row">
            <dt>Delivered on</dt>
            <dd>{c.judgment ? c.judgment.deliveredOn : "Judgment reserved"}</dd>
          </div>
          <div className="col-headnote-row"><dt>The charge</dt><dd>{c.charge}</dd></div>
        </dl>
      </header>

      {!selfContained && (
        <>
          <section className="col-section">
            <h3 className="col-h3">Statement of Facts</h3>
            {c.facts.map((f, i) => (
              <p key={i} className="col-body"><span className="col-para-no">[{factsStart + i}]</span> {f}</p>
            ))}
            <p className="col-margin" aria-label="judge's handwritten note">{c.margin}</p>
          </section>

          {c.issues && c.issues.length > 0 && (
            <section className="col-section">
              <h3 className="col-h3">Issues Before the Court</h3>
              {c.issues.map((iss, i) => (
                <p key={i} className="col-body"><span className="col-para-no">({letters[i]})</span> {iss}</p>
              ))}
            </section>
          )}
        </>
      )}

      {!c.judgment ? (
        <section className="col-section col-reserved">
          <Stamp text="JUDGMENT RESERVED" tone="closed" visible={true} />
          <p className="col-body">
            The Court has heard the matter and retired to consider. Judgment will be
            handed down by the Honourable Judge Lee Que in due course. The parties are
            warned not to act brand new in the interim.
          </p>
        </section>
      ) : !ruled ? (
        <div className="col-rule-cta col-noprint">
          <button className="col-btn" onClick={() => setRuled(true)}>
            Read the judgment
          </button>
        </div>
      ) : (
        <section className="col-section" ref={verdictRef}>
          <h3 className="col-h3 col-h3-judgment">Judgment</h3>
          <p className="col-coram-line">LEE QUE J</p>

          {c.judgment.sections.map((s, si) => (
            <div key={si}>
              <h4 className="col-h4">{s.heading}</h4>
              {s.paras.map((p, i) => (
                <p key={i} className="col-body">
                  {!s.unnumbered && <span className="col-para-no">[{sectionStarts[si] + i}]</span>} {p}
                </p>
              ))}
            </div>
          ))}

          <h4 className="col-h4">Order</h4>
          <p className="col-body">{c.judgment.orderIntro || "The Court therefore makes the following order:"}</p>
          {c.judgment.order.map((o, i) => (
            <p key={i} className="col-body col-order-item"><span className="col-para-no">{i + 1}.</span> {o}</p>
          ))}

          {c.judgment.postscript && (
            <>
              <h4 className="col-h4">{c.judgment.postscript.heading}</h4>
              {c.judgment.postscript.paras.map((p, i) => (
                <p key={i} className="col-body">{p}</p>
              ))}
            </>
          )}

          <Stamp text={c.judgment.stamp} tone={c.judgment.stampTone} visible={ruled} />

          {c.judgment.verse && c.judgment.verse.length > 0 && (
            <div className="col-verse">
              <p className="col-verse-title">Closing words of the Court</p>
              {c.judgment.verse.map((line, i) => (
                <p key={i} className="col-verse-line">{line}</p>
              ))}
            </div>
          )}
          <p className="col-signoff">{c.judgment.closing || "So ordered. ♥ The Honourable Judge Lee Que"}</p>
        </section>
      )}
    </article>
  );
}

function Petition() {
  const [sent, setSent] = useState(false);
  const [story, setStory] = useState("");
  const [name, setName] = useState("");
  const [look, setLook] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/petitions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, look, story }),
      });

      if (response.ok) {
        setSent(true);
      } else {
        alert("The Registry rejected your filing. Please try again.");
      }
    } catch (error) {
      alert("A localized routing error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="col-petition">
      <h3 className="col-h3 col-h3-center">File Your Petition</h3>
      <p className="col-body col-center">
        The Court will soon begin hearing petitions from the public. Wronged parties may
        lodge their case below. Selected matters will be heard, judged and sentenced in
        verse by Judge Lee Que herself.
      </p>
      {!sent ? (
        <div className="col-form">
          <label className="col-label-input">
            Petitioner (or alias, the Court respects anonymity)
            <input
              className="col-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. A Woman Scorned, Cape Town"
            />
          </label>
          <label className="col-label-input">
            Describe yourself as the court sketch artist would see you
            <input
              className="col-input"
              value={look}
              onChange={(e) => setLook(e.target.value)}
              placeholder="One detail. Pink hair, gold hoops, red nails. The Court will name you."
            />
          </label>
          <label className="col-label-input">
            Statement of facts
            <textarea
              className="col-input col-textarea"
              value={story}
              onChange={(e) => setStory(e.target.value)}
              rows={5}
              placeholder="Set out what happened. Dates, exhibits and audacity levels welcome."
            />
          </label>
          <button
            className="col-btn"
            onClick={handleSubmit}
            disabled={!story.trim() || isSubmitting}
          >
            {isSubmitting ? "Lodging..." : "Lodge with the registrar"}
          </button>
        </div>
      ) : (
        <div className="col-received">
          <div className="col-stamp col-stamp-in col-stamp-small" style={{ color: "#23409F", borderColor: "#23409F" }}>
            RECEIVED
          </div>
          <p className="col-body col-center">
            Your matter has been noted{name.trim() ? `, ${name.trim()}` : ""}. When the
            registry opens, the Court will call the worthy cases to the roll. Justice is
            patient. So is the Judge.
          </p>
          {look.trim() && (
            <p className="col-margin col-margin-center" aria-label="judge's handwritten note">
              the Court is minded to name you "{look.trim()}". it suits you.
            </p>
          )}
        </div>
      )}
      <div className="col-registry-notice">
        <p className="col-notice-title">Registry Notice</p>
        <p className="col-body">
          Upon lodgement, your Petition shall be reviewed by the Registrar and, if
          accepted, entered upon the Court Roll in due course.
        </p>
        <p className="col-body">
          As this Honourable Court receives more matters than may reasonably be heard
          by a single Judge, Petitioners are encouraged to inspect the Court Roll and
          Reported Decisions periodically to determine whether their matter has been
          enrolled or judgment delivered.
        </p>
        <p className="col-body">
          The Registry shall not pursue Petitioners, issue personal reminders, or
          provide individual notifications. To do so would, in many instances,
          resemble the very conduct giving rise to the matters before this Court.
        </p>
      </div>
    </section>
  );
}

function Docket({ cases, title, empty, onOpen }) {
  return (
    <section className="col-docket">
      <h2 className="col-h3">{title}</h2>
      {cases.length === 0 ? (
        <p className="col-body col-center col-empty">{empty}</p>
      ) : (
        <ul className="col-list">
          {cases.map((c) => (
            <li key={c.id}>
              <button className="col-row" onClick={() => onOpen(c.id)}>
                <span className="col-row-no">{c.no}</span>
                <span className="col-row-parties">
                  {c.parties[0]} <em>v</em> {c.parties[1]}
                </span>
                <span className="col-row-charge">
                  {c.judgment ? "Judgment delivered · charge sealed until the file is opened" : "Judgment reserved · charge sealed until the file is opened"}
                </span>
                <span className="col-row-open">Open file →</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Preamble() {
  const whereas = [
    "WHEREAS matters of the heart have, throughout history, occasioned confusion, disappointment, unreasonable conduct, and injuries for which no ordinary court has seen fit to provide a remedy;",
    "AND WHEREAS countless Plaintiffs have been left without clarity, closure, or any competent authority before whom to seek relief;",
    "AND WHEREAS ambiguity hath too often masqueraded as honesty, inconsistency as complexity, and emotional negligence as circumstance;",
    "AND WHEREAS justice requireth that conduct be examined not merely by what was said, but by what was done;",
  ];
  return (
    <section className="col-page">
      <h2 className="col-h3">Preamble</h2>
      {whereas.map((w, i) => (
        <p key={i} className="col-body col-whereas">{w}</p>
      ))}
      <p className="col-body col-whereas">
        NOW THEREFORE, there is hereby established The Court of Affections:
      </p>
      <p className="col-body">
        a Court constituted for the hearing and determination of petitions arising
        from situationships, talking stages, almost-relationships, and all matters
        incidental thereto.
      </p>
      <div className="col-preamble-verse">
        <p>This Court shall proceed with reason before resentment,</p>
        <p>evidence before assumption,</p>
        <p>and judgment before impulse.</p>
        <p className="col-preamble-gap">Its purpose shall not be revenge,</p>
        <p>but clarity;</p>
        <p>not humiliation,</p>
        <p>but understanding;</p>
        <p>not reconciliation,</p>
        <p>but justice.</p>
        <p className="col-preamble-gap">And where justice cannot mend the heart,</p>
        <p>it shall, at the very least,</p>
        <p>restore the Plaintiff's peace of mind.</p>
      </div>
      <p className="col-session">Court is now in session.</p>
    </section>
  );
}

function About() {
  return (
    <section className="col-page">
      <h2 className="col-h3">About the Court</h2>
      <p className="col-body">
        The Court of Affections hears matters of the heart with the seriousness they were
        denied at the time. Situationships, mixed signals, seasonal returns and
        messages left on read are received into evidence, written up as proper cases
        and adjudicated in full.
      </p>
      <p className="col-body">
        Parties appear under court names assigned by the Judge. Plaintiffs are named
        for how they look. Defendants are named for how they behaved. The Court finds
        this system both protective and, frankly, sufficient.
      </p>
      <p className="col-body">
        The Honourable Judge Lee Que presides. Judgments are delivered in writing,
        scrutinizing every action, and are final.
      </p>
    </section>
  );
}

function Rules() {
  const rules = [
    {
      n: 1,
      title: "Jurisdiction",
      paras: [
        "The Court of Affections is a court of limited jurisdiction.",
        "It does not possess authority to compel emotional maturity, restore failed relationships, rewrite text messages, recover wasted time, or regulate the character of Defendants.",
        "Its jurisdiction extends solely to the determination of whether the Plaintiff has been wronged in law, equity, or common sense, and to the granting of such relief as may reasonably restore the Plaintiff's peace of mind.",
      ],
    },
    {
      n: 2,
      title: "Duty of Candour",
      paras: [
        "Every Plaintiff shall tell the truth, the whole truth, and nothing but the screenshots.",
        "Material omissions may result in the dismissal of the petition.",
      ],
    },
    {
      n: 3,
      title: "Burden of Proof",
      paras: [
        "The burden of proof rests upon the Plaintiff.",
        "Evidence may include, but is not limited to:",
      ],
      list: [
        "screenshots;",
        "text messages;",
        "voice notes;",
        "photographs;",
        "playlists;",
        "borrowed hoodies;",
        "and any other exhibit tending to establish emotional liability.",
      ],
    },
    {
      n: 4,
      title: "Standard of Review",
      paras: [
        "The Court shall determine matters on the balance of probabilities and vibes.",
      ],
    },
    {
      n: 5,
      title: "Defendant's Absence",
      paras: [
        "The Defendant shall not be entitled to complain of proceedings conducted in absentia.",
        "All Defendants are deemed to have waived their right of appearance by failing to communicate properly in the first place.",
      ],
    },
    {
      n: 6,
      title: "Relief Sought",
      paras: [
        "Every Plaintiff shall specify the relief sought.",
        "The Court shall grant only such relief as lies within its jurisdiction.",
        "Requests that the Court compel the Defendant to \"realise what they lost\" shall be declined for want of jurisdiction.",
      ],
    },
    {
      n: 7,
      title: "Costs",
      paras: [
        "Costs ordinarily follow the event.",
        "Where both parties have behaved questionably, each shall bear their own emotional costs.",
      ],
    },
    {
      n: 8,
      title: "Precedent",
      paras: [
        "The Court shall ordinarily follow its previous decisions unless persuaded that an earlier judgment was clearly wrong.",
        "The phrase \"it's complicated\" shall not constitute sufficient reason for departing from precedent.",
      ],
    },
    {
      n: 9,
      title: "Finality",
      paras: [
        "Judgments of this Court are final.",
        "Appeals may be directed to therapy, trusted friends, or a well-considered period of personal reflection.",
        "The Court itself shall entertain none.",
      ],
    },
    {
      n: 10,
      title: "Decorum",
      paras: [
        "Parties shall conduct themselves with dignity.",
        "Passive aggression, subtweeting, and indirect Instagram notes are strongly discouraged whilst proceedings remain pending.",
      ],
    },
  ];
  return (
    <section className="col-page">
      <h2 className="col-h3">Rules of the Court</h2>
      {rules.map((r) => (
        <div key={r.n} className="col-rule">
          <h4 className="col-h4">Rule {r.n} · {r.title}</h4>
          {r.paras.map((p, i) => (
            <p key={i} className="col-body">{p}</p>
          ))}
          {r.list && (
            <ul className="col-evidence-list">
              {r.list.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
      <div className="col-rule">
        <h4 className="col-h4">Rule 11 · The Golden Rule</h4>
        <div className="col-preamble-verse col-golden">
          <p>The Court concerneth itself not with perfect people,</p>
          <p>but with unreasonable conduct.</p>
          <p className="col-preamble-gap">Accordingly,</p>
          <p>the question is never,</p>
          <p>"Did the Defendant make a mistake?"</p>
          <p className="col-preamble-gap">The question is,</p>
          <p>"Should the Plaintiff continue entertaining it?"</p>
        </div>
      </div>
    </section>
  );
}

function Home({ onNav, cases }) {
  const pending = cases.filter((c) => !c.judgment).length;
  const decided = cases.filter((c) => c.judgment).length;
  return (
    <section className="col-page col-home">
      <p className="col-body col-center">
        Welcome to the Court of Affections, where matters of the heart are finally taken as
        seriously as they felt. Cases are heard, facts are recorded and judgments are
        handed down in writing by the Honourable Judge Lee Que.
      </p>
      <div className="col-home-stats">
        <div className="col-stat"><span className="col-stat-no">{pending}</span><span className="col-stat-label">matters on the roll</span></div>
        <div className="col-stat"><span className="col-stat-no">{decided}</span><span className="col-stat-label">reported decisions</span></div>
      </div>
      <div className="col-home-ctas">
        <button className="col-btn" onClick={() => onNav("roll")}>View the Court Roll</button>
        <button className="col-btn col-btn-ghost" onClick={() => onNav("petition")}>File a Petition</button>
      </div>
    </section>
  );
}

const AUTHORITIES = [
  { no: 1, title: "The Reasonable Flirt Standard", estab: "Pink Hair v Maybe · CoA 01/2026", blocks: [
    ["Authority", ["The Court established that liability in matters of romance shall not be determined by the Defendant's undisclosed intentions, but by the objective standard of the Reasonable Flirt.", "The relevant inquiry is therefore not \"What did the Defendant mean?\" but rather \"What would a reasonable person have understood from the Defendant's conduct?\"", "Where a Defendant consistently performs the ordinary incidents of a romantic relationship, a reasonable person is entitled to infer that such conduct carries its ordinary meaning."]],
    ["Purpose", ["The Standard prevents Defendants from escaping liability by relying upon private intentions inconsistent with their public behaviour."]],
    ["Judicial Significance", ["This Authority forms the foundation of all subsequent jurisprudence concerning misleading romantic conduct."]],
  ]},
  { no: 2, title: "Conduct Seldom Perjures Itself", estab: "Pink Hair v Maybe · Analysis, paragraph 3", blocks: [
    ["Judicial Dictum", ["Conduct, by contrast, seldom perjures itself."]],
    ["Authority", ["Where a Defendant's words and conduct cannot reasonably be reconciled, the Court shall ordinarily prefer conduct. Words are easily revised. Conduct leaves evidence.", "Accordingly, declarations such as \"I'm not looking for anything serious\" shall carry little weight where the Defendant thereafter behaves in every material respect as though serious commitment already exists."]],
    ["Practical Effect", ["This Authority operates as an evidentiary rule throughout the Court's jurisprudence. Conduct is treated as the strongest available evidence of intention."]],
  ]},
  { no: 3, title: "Relationship by Performance", estab: "Pink Hair v Maybe · Finding", blocks: [
    ["Authority", ["A relationship may arise by performance notwithstanding its denial by declaration.", "A Defendant who voluntarily undertakes the ordinary responsibilities, privileges, and expectations of a romantic partner cannot thereafter deny the existence of the relationship merely because no formal title was agreed.", "The law recognises substance over semantics."]],
  ]},
  { no: 4, title: "The Toothbrush Principle", estab: "Smiley v Grey Area · Analysis, paragraph 22", blocks: [
    ["Authority", ["Where a Plaintiff's toothbrush is knowingly permitted to remain at a Defendant's residence for a prolonged period without objection, disclaimer, or relocation, a rebuttable presumption arises that the relationship has advanced beyond casual acquaintance."]],
    ["Nature of the Presumption", ["The presumption is rebuttable. The Defendant remains entitled to provide an innocent explanation.", "However, the burden shifts to the Defendant to demonstrate why the continued presence of the toothbrush should not be interpreted as evidence of relational permanence."]],
    ["Rationale", ["Unlike ordinary personal items, a toothbrush is an object associated with routine, permanence, and repeated access. Its continued presence is therefore highly persuasive evidence of an established relationship."]],
  ]},
  { no: 5, title: "The Acquiescence Principle", estab: "Smiley v Grey Area · Analysis, paragraphs 18\u201323", blocks: [
    ["Authority", ["Silence, where accompanied by knowledge and opportunity to object, may amount to acquiescence.", "Accordingly, where the Defendant knowingly permits relationship-like conduct to continue without protest, the Court may infer acceptance of the legal consequences naturally flowing therefrom."]],
  ]},
  { no: 6, title: "Labels are Legally Insignificant", estab: "Smiley v Grey Area", blocks: [
    ["Authority", ["Titles do not create relationships. Conduct does.", "The absence of labels is therefore evidential only. It is never conclusive.", "The Court shall always prefer objective behaviour over subjective terminology."]],
  ]},
  { no: 7, title: "Duty of Honesty", estab: "Glossy Lips v Fine Print · Paragraphs 12\u201316", blocks: [
    ["Authority", ["Exclusivity requires agreement. Honesty requires none.", "The Court recognises no legal obligation to enter into an exclusive relationship. It does, however, recognise an immediate obligation not to misrepresent one's romantic circumstances.", "Accordingly, a party who knowingly creates a false impression regarding competing romantic interests commits a breach of the duty of honesty."]],
  ]},
  { no: 8, title: "Fraudulent Emotional Misrepresentation", estab: "Glossy Lips v Fine Print", blocks: [
    ["Authority", ["Fraudulent Emotional Misrepresentation occurs where a Defendant knowingly creates a materially false impression regarding his or her romantic circumstances upon which the Plaintiff reasonably relies to their emotional detriment.", "The elements are: (a) a representation; (b) knowledge of its falsity; (c) reasonable reliance; (d) emotional prejudice."]],
  ]},
  { no: 9, title: "The Roster Rule", estab: "Glossy Lips v Fine Print · Order, paragraph 5", blocks: [
    ["Authority", ["A person remains legally free to pursue multiple romantic interests.", "However, a person may not represent that there are no competing interests whilst knowingly maintaining a roster of undisclosed alternatives.", "Such conduct constitutes Fraudulent Emotional Misrepresentation."]],
  ]},
  { no: 10, title: "Administrative Efficiency is No Defence", estab: "Glossy Lips v Fine Print · Analysis, paragraphs 26\u201333", blocks: [
    ["Authority", ["The existence of a carefully maintained roster demonstrates organisation. Organisation demonstrates intention. Intention rebuts accident.", "Accordingly, systematic romantic duplication shall not be excused merely because it was competently administered.", "The Court does not reward efficiency in deception."]],
  ]},
  { no: 11, title: "The Principle of Contextual Interpretation", estab: "Pearl Earrings v Double Tap · CoA 08/2026 · Principle Established, paragraphs 10\u201311", blocks: [
    ["Authority", ["Digital conduct shall never be interpreted in isolation. Its significance arises entirely from the history and relationship of the parties.", "A story like may therefore be meaningless between strangers and deeply significant between former lovers. The act itself does not change. Its context does."]],
    ["Corollary", ["Repeated passive engagement cannot, without more, discharge the responsibilities of ordinary communication.", "Presence is not conversation. Visibility is not clarity. Attention is not intention."]],
    ["Rationale", ["Digital engagement possesses no inherently romantic character. To hold otherwise would plunge the jurisdiction into complete administrative collapse.", "The enquiry accordingly concerns not the digital act itself, but the relationship in which that act occurred. Conduct without context is merely movement. Context gives conduct meaning."]],
    ["Practical Effect", ["Passive digital interaction, without meaningful communication, is incapable of creating any reasonable expectation that a relationship exists or is being revived.", "Observation is not communication. Parties wishing to communicate remain at liberty to employ the messaging function provided for precisely that purpose."]],
  ]},
  { no: 12, title: "The Presumption of Deliberate Silence", estab: "Butterfly Clips v Gym Selfie · CoA 03/2026 · Paragraphs 14\u201317", blocks: [
    ["Authority", ["Where a message has been read and the recipient thereafter demonstrates continued voluntary activity on the same device without responding within a reasonable time, the Court shall presume, for the limited purpose of protecting the Plaintiff's peace of mind, that the silence is deliberate."]],
    ["Nature of the Presumption", ["The presumption is expressly rebuttable. A reasonable explanation subsequently provided shall be assessed on its own merits.", "The presumption does not determine the Defendant's true state of mind. It merely allocates the burden of uncertainty."]],
    ["Rationale", ["A waiting party shall not be expected to remain indefinitely in emotional suspense.", "The law values certainty. Where certainty cannot be achieved, it prefers a rebuttable presumption to endless speculation."]],
    ["Judicial Significance", ["The Presumption operates as protective rather than punitive doctrine. It does not compel another to answer. It releases one from waiting forever."]],
  ]},
  { no: 13, title: "The Story-Reply Distinction", estab: "Butterfly Clips v Gym Selfie · Paragraphs 5\u20137", blocks: [
    ["Authority", ["A reply is a communication directed toward the sender. A story is a publication directed toward the public. The two ought not to be confused.", "Accordingly, the publication of content to one's story, however proximate in time to the reading of a message, shall not constitute a reply in law."]],
    ["Rationale", ["Were the position otherwise, every sunset photograph, mirror selfie and motivational quotation would become capable of answering private correspondence. Such a rule would produce chaos."]],
  ]},
];

const MAXIMS = [
  "Conduct seldom perjures itself.",
  "The law concerneth itself with conduct, not convenience.",
  "Exclusivity requires agreement. Honesty requires none.",
  "Ambiguity is not a recognised form of honesty.",
  "Labels are evidence. Conduct is proof.",
  "Presence is not conversation. Visibility is not clarity. Attention is not intention.",
  "Conduct without context is merely movement. Context gives conduct meaning.",
  "A reply is a communication directed toward the sender. A story is a publication directed toward the public.",
  "The law cannot compel another to answer. It can, however, release one from waiting forever.",
  "The Court possesses no jurisdiction to compel maturity.",
  "Justice restores peace. It does not resurrect relationships.",
];

function BookOfAuthorities({ onBack }) {
  return (
    <article className="col-file">
      <div className="col-file-toolbar col-noprint">
        <button className="col-back" onClick={onBack}>← back to the registry</button>
      </div>
      <header className="col-file-head" style={{ textAlign: "center" }}>
        <p className="col-kicker">In the matter of modern romance</p>
        <h2 className="col-parties">The Book of Authorities</h2>
        <p className="col-body">A Digest of the Principles Established by the Court of Affections</p>
        <p className="col-motto">"The Court does not reinvent the law. It merely discovers it, one situationship at a time."</p>
      </header>
      {AUTHORITIES.map((a) => (
        <section key={a.no} className="col-section col-authority">
          <p className="col-auth-no">Authority No. {a.no}</p>
          <h3 className="col-auth-title">{a.title}</h3>
          <p className="col-auth-estab">Established in {a.estab}</p>
          {a.blocks.map(([sub, paras], i) => (
            <div key={i}>
              <h4 className="col-h4 col-h4-small">{sub}</h4>
              {paras.map((p, j) => (
                <p key={j} className="col-body">{p}</p>
              ))}
            </div>
          ))}
        </section>
      ))}
      <section className="col-section col-maxims">
        <h3 className="col-h3 col-h3-center">Foundational Maxims of the Court</h3>
        <div className="col-preamble-verse">
          {MAXIMS.map((m, i) => (
            <p key={i}>{m}</p>
          ))}
        </div>
      </section>
    </article>
  );
}

function Registry({ onOpenCase, onOpenBook, cases }) {
  const decided = cases.filter((c) => c.judgment);
  return (
    <section className="col-page">
      <h2 className="col-h3">The Registry · Certified Documents</h2>
      <p className="col-body">
        The official documents of the Court, available for inspection. Each may be read
        here in full or taken away as a certified copy.
      </p>
      <ul className="col-list">
        <li>
          <button className="col-row" onClick={onOpenBook}>
            <span className="col-row-no">DIGEST</span>
            <span className="col-row-parties">The Book of Authorities</span>
            <span className="col-row-charge">The principles established by the Court, digested</span>
            <span className="col-row-open">Read →</span>
          </button>
        </li>
        {decided.map((c) => (
          <li key={c.id}>
            <button className="col-row" onClick={() => onOpenCase(c.id)}>
              <span className="col-row-no">{c.no}</span>
              <span className="col-row-parties">
                {c.parties[0]} <em>v</em> {c.parties[1]}
              </span>
              <span className="col-row-charge">Judgment of {c.judgment.deliveredOn} · full document</span>
              <span className="col-row-open">Read →</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

const NAV = [
  { key: "home", label: "🏛 Home" },
  { key: "about", label: "⚖️ About the Court" },
  { key: "preamble", label: "📜 Preamble" },
  { key: "petition", label: "📝 File a Petition" },
  { key: "roll", label: "📋 Court Roll" },
  { key: "reported", label: "📚 Reported Decisions" },
  { key: "registry", label: "🗂 The Registry" },
  { key: "rules", label: "📖 Rules of the Court" },
];

export default function CourtOfAffections({ cases }) {
  const [page, setPage] = useState("home");
  const [openCase, setOpenCase] = useState(null);
  const [docMode, setDocMode] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);
  const current = cases.find((c) => c.id === openCase);

  const go = (p) => { setOpenCase(null); setDocMode(false); setBookOpen(false); setPage(p); };
  const openFromRegistry = (id) => { setDocMode(true); setOpenCase(id); };

  return (
    <div className="col-root">

      <div className="col-sheet">
        <header className="col-masthead">
          <Seal />
          <p className="col-kicker">In the matter of modern romance</p>
          <h1 className="col-title">The Court of Affections</h1>
          <p className="col-presiding">The Honourable Judge Lee Que presiding</p>
          <p className="col-motto">"The law takes notice where love does not."</p>
        </header>

        <nav className="col-nav col-noprint" aria-label="Court navigation">
          {NAV.map((n) => (
            <button
              key={n.key}
              className={`col-nav-item ${page === n.key && !current ? "col-nav-active" : ""}`}
              onClick={() => go(n.key)}
            >
              {n.label}
            </button>
          ))}
        </nav>

        {current ? (
          <CaseFile c={current} autoOpen={docMode} onBack={() => { setOpenCase(null); setDocMode(false); }} />
        ) : bookOpen ? (
          <BookOfAuthorities onBack={() => setBookOpen(false)} />
        ) : page === "home" ? (
          <Home onNav={go} cases={cases} />
        ) : page === "about" ? (
          <About />
        ) : page === "preamble" ? (
          <Preamble />
        ) : page === "petition" ? (
          <Petition />
        ) : page === "registry" ? (
          <Registry onOpenCase={openFromRegistry} onOpenBook={() => setBookOpen(true)} cases={cases} />
        ) : page === "roll" ? (
          <Docket
            cases={cases.filter((c) => !c.judgment)}
            title="The Court Roll · Winter Session 2026"
            empty="The roll is clear. The Court is between heartbreaks."
            onOpen={setOpenCase}
          />
        ) : page === "reported" ? (
          <Docket
            cases={cases.filter((c) => c.judgment)}
            title="Reported Decisions of the Court of Affections"
            empty="No judgments have been reported yet. The Court is considering, and the Court will not be rushed."
            onOpen={setOpenCase}
          />
        ) : (
          <Rules />
        )}

        <footer className="col-footer">
  <p>
    <a href="/admin" style={{ textDecoration: "none", color: "inherit", cursor: "pointer" }}>
      A Lee Que production
    </a> · All rulings final · No correspondence will be entered into with defendants
  </p>
</footer>
      </div>
    </div>
  );
}

