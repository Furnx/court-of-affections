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

const CASES = [
  {
    id: "col-01",
    no: "CoA 01/2026",
    parties: ["Pink Hair", "Maybe"],
    charge: "Breach of promise. Reckless emission of mixed signals.",
    heardOn: "3 July 2026",
    issues: [
      "Whether the Defendant's conduct over four months constituted a relationship in substance.",
      "Whether the plea of 'not ready for anything serious' is available to a party who behaves in all material respects as a boyfriend.",
      "The appropriate order in respect of the hoodie.",
    ],
    facts: [
      "The Defendant pursued the Plaintiff for a period of four months with sustained and deliberate effort. Good morning texts were exchanged daily. Playlists were made. A hoodie was borrowed and never returned.",
      "Upon the Plaintiff raising the question of commitment, the Defendant stated that he was, quote, not ready for anything serious right now, end quote, yet continued to behave in all material respects as a boyfriend.",
      "The Court notes that the Defendant attended a family braai and charmed the Plaintiff's aunt. This fact is treated as an aggravating circumstance.",
    ],
    margin: "he knew what he was doing.",
    judgment: {
      deliveredOn: "15 July 2026",
      sections: [
        {
          heading: "Introduction",
          paras: [
            "This matter concerns a recurring question in the modern law of romance: whether a party may disclaim commitment whilst simultaneously conducting himself in every material respect as though commitment had already been assumed. Put differently, can one enjoy the fruits of a relationship whilst denying that the tree exists?",
          ],
        },
        {
          heading: "Analysis",
          paras: [
            "The Respondent submits that he was \"not ready for anything serious.\" The Court accepts that such a state of mind is legally available to any person.",
            "What is not available, however, is the privilege of advancing that proposition whilst dispatching daily good-morning messages, curating shared playlists, attending family gatherings, borrowing garments under circumstances inconsistent with temporary association, and otherwise presenting oneself as a boyfriend in all but title.",
            "The Court has previously observed, although only in obiter, that labels are the weakest evidence of intention. Conduct, by contrast, seldom perjures itself.",
            "Considerable reliance was placed upon the Respondent's statement that he \"did not wish to lead the Applicant on.\"",
            "Unfortunately for the Respondent, the evidence demonstrates that he nevertheless arrived at precisely that destination.",
          ],
        },
        {
          heading: "On the Hoodie",
          paras: [
            "A separate issue concerns the hoodie.",
            "Although counsel devoted relatively little argument to this question, the Court is unable to overlook the garment's disappearance.",
            "The common law has yet to recognise emotional abandonment as conferring rights of ownership.",
          ],
        },
        {
          heading: "Finding",
          paras: [
            "This Court is satisfied that the Respondent's actions constituted what may properly be described as relationship by performance whilst denying relationship by declaration.",
            "Such conduct creates an unacceptable degree of emotional uncertainty and falls below the standard expected of a reasonable flirt.",
          ],
        },
      ],
      order: [
        "The Plaintiff is advised to cease all further attempts at interpretation.",
        "The Plaintiff shall immediately recover all remaining dignity and proceed without further correspondence.",
        "The Plaintiff is released from any obligation to await a text, a sign, a \"maybe\", or an explanation.",
        "The Plaintiff is free to redirect affection toward persons capable of coherent communication.",
        "The Plaintiff is granted leave to block, mute, archive, ignore, or simply laugh, as circumstances require.",
        "The Registrar is directed to close this file permanently.",
      ],
      stamp: "GUILTY OF LEADING ON",
      stampTone: "guilty",
    },
  },
  {
    id: "col-02",
    no: "CoA 02/2026",
    parties: ["Smiley", "Grey Area"],
    charge: "Failure to define the relationship within a reasonable time.",
    heardOn: "6 July 2026",
    issues: [
      "Whether six months of couple-like conduct establishes a relationship de facto, notwithstanding the absence of a title.",
      "Whether the submission that 'labels ruin things' discloses any recognisable defence.",
    ],
    facts: [
      "The parties conducted themselves as a couple in every respect except the name. Meals were shared. Families were mentioned. A toothbrush was stationed at the Defendant's residence without objection.",
      "When asked what they were, the Defendant replied that labels ruin things. The Plaintiff, against the advice of her friends, accepted this submission.",
      "Six months elapsed. The situation did not.",
    ],
    margin: "labels don't ruin things. people do.",
    judgment: {
      deliveredOn: "15 July 2026",
      selfContained: true,
      sections: [
        {
          heading: "Introduction",
          paras: [
            "This matter concerns a question that has troubled litigants for generations: whether one may enjoy all the benefits of a relationship whilst indefinitely declining to acknowledge its existence.",
            "The Defendant submits, in essence, that the absence of an agreed label prevented the formation of any recognisable relationship.",
            "The Plaintiff contends that words became unnecessary once conduct had spoken so consistently.",
          ],
        },
        {
          heading: "Statement of Facts",
          paras: [
            "The material facts are largely common cause.",
            "Over a period of approximately six months, the parties conducted themselves in every material respect as a committed couple. Meals were shared. Emotional exclusivity was implied. Future plans were discussed. Families entered the conversation.",
            "Of particular evidential significance is the fact that the Plaintiff's toothbrush was stationed at the Defendant's residence without objection, removal, or disclaimer.",
            "Upon being asked to define the relationship, the Defendant responded that \"labels ruin things.\"",
            "The Plaintiff, displaying optimism beyond what this Court considers objectively reasonable, accepted this explanation.",
            "Six months later, clarity had not improved.",
          ],
        },
        {
          heading: "Issues Before the Court",
          paras: [
            "The Court is required to determine: (a) whether sustained conduct may establish the existence of a relationship notwithstanding the Defendant's refusal to attach a title thereto; and (b) whether the phrase \"labels ruin things\" constitutes a legally recognisable defence in the jurisprudence of this Court.",
          ],
        },
        {
          heading: "Applicable Principles",
          paras: [
            "This Court recently held in Pink Hair v Maybe (CoA 01/2026) that conduct seldom perjures itself and that liability in matters of romance is to be assessed according to the Reasonable Flirt Standard.",
            "The Court further observed that where words and conduct cannot be reconciled, conduct shall ordinarily be preferred, being less susceptible to convenient revision.",
          ],
        },
        {
          heading: "Analysis",
          paras: [
            "The Defendant asks this Court to believe that the parties remained undefined despite six months of relationship-like conduct.",
            "That submission cannot survive the evidence.",
            "Shared meals may be explained.",
            "Frequent communication may be explained.",
            "Even meeting one's family, while highly persuasive, may admit of exceptional explanation.",
            "A toothbrush, however, occupies a different category altogether.",
            "A toothbrush is not a casual visitor.",
            "It is an object of permanence.",
            "The Court therefore holds that permitting the Plaintiff's toothbrush to remain at the Defendant's residence without objection constituted objective conduct consistent with acceptance, acquiescence, and the ordinary incidents of an exclusive relationship.",
            "This Court recognises what shall henceforth be known as the Toothbrush Principle: where a Plaintiff's toothbrush is knowingly permitted to remain at a Defendant's residence for a prolonged period without protest, disclaimer, or relocation, a rebuttable presumption arises that the relationship has advanced beyond casual acquaintance.",
            "The Defendant has produced no evidence sufficient to rebut that presumption.",
            "The submission that \"labels ruin things\" likewise cannot avail the Defendant.",
            "Labels do not ruin healthy relationships.",
            "They merely inconvenience those seeking the benefits of commitment without accepting its responsibilities.",
            "The Court therefore rejects the defence in its entirety.",
          ],
        },
        {
          heading: "Finding",
          paras: [
            "The Court finds that the Defendant, through sustained conduct inconsistent with his own representations, created a reasonable belief that the parties were in an exclusive relationship.",
            "The subsequent reliance upon semantic ambiguity cannot defeat six months of objective evidence.",
            "Judgment is therefore entered in favour of the Plaintiff.",
          ],
        },
        {
          heading: "Jurisdictional Note",
          unnumbered: true,
          paras: [
            "This Court is empowered to determine liability only. It lacks jurisdiction to compel affection, maturity, accountability, emotional intelligence, or genuine communication. Any expectation that the Defendant shall become a better person falls beyond the competence of this Court.",
          ],
        },
      ],
      orderIntro: "IT IS ORDERED THAT:",
      order: [
        "The Plaintiff is declared not delusional.",
        "The Defendant's reliance upon the phrase \"labels ruin things\" is rejected as lacking legal merit and shall not constitute a defence before this Court.",
        "The Plaintiff is advised to remove her toothbrush, reclaim any remaining personal property, and redirect her affection toward persons capable of coherent communication.",
        "The Registrar shall record this matter as authority for the Toothbrush Principle.",
        "The Registrar is directed to close this file permanently.",
      ],
      stamp: "DECLARED NOT DELUSIONAL",
      stampTone: "declared",
      closing: "COURT ADJOURNED.",
    },
  },
  {
    id: "col-03",
    no: "CoA 03/2026",
    parties: ["Butterfly Clips", "Gym Selfie"],
    charge: "Dereliction of reply. Contempt of conversation.",
    heardOn: "8 July 2026",
    issues: [
      "Whether a read receipt followed by story activity constitutes a reply in law.",
      "Whether silence, in the circumstances, amounted to an answer.",
      "The admissibility of the Plaintiff's four unsent drafts.",
    ],
    facts: [
      "At 21:47 the Plaintiff sent a message of moderate emotional weight. Delivery was confirmed. Read receipt was recorded at 21:49.",
      "No reply followed. The Defendant was nonetheless observed posting to his story at 22:15, 23:02 and again at 01:30, the last being a gym selfie of no urgency whatsoever.",
      "The Plaintiff drafted and deleted four follow-up messages. The Court has reviewed the drafts and finds them, frankly, too gracious.",
    ],
    margin: "the gym selfie was violent.",
    judgment: {
      deliveredOn: "18 July 2026",
      restartNumbering: true,
      sections: [
        {
          heading: "Introduction",
          paras: [
            "This matter concerns the legal significance of silence in the age of read receipts.",
            "The Defendant read the Plaintiff's message. Shortly thereafter, he uploaded a gym selfie to his Instagram story. No reply was sent.",
            "The Plaintiff does not contend that the gym selfie itself constituted a reply. Rather, she submits that the Defendant's continued activity on social media demonstrated both awareness of her message and a conscious election not to respond.",
            "The Court is therefore called upon to determine what, if anything, the law should infer from deliberate silence accompanied by demonstrable online activity.",
          ],
        },
        {
          heading: "Whether the gym selfie amounted to a reply",
          paras: [
            "The Court rejects the proposition that the Defendant replied merely by posting a gym selfie.",
            "A reply is a communication directed toward the sender. A story is a publication directed toward the public. The two ought not to be confused.",
            "Were this Court to hold otherwise, every sunset photograph, mirror selfie and motivational quotation would become capable of answering private correspondence. Such a rule would produce chaos. The Court declines the invitation.",
          ],
        },
        {
          heading: "What the evidence does establish",
          paras: [
            "The evidence proves three matters: (a) the Defendant received the Plaintiff's message; (b) the Defendant read it; and (c) the Defendant remained sufficiently active on his device to publish content thereafter.",
            "These facts establish awareness. They establish availability. They do not establish motive.",
            "The Court shall not infer intention where the evidence equally supports multiple reasonable explanations. Romantic litigation is sufficiently difficult without the judiciary pretending to read minds.",
            "The Defendant may have been uncertain. He may have required time. He may have lacked the emotional capacity to respond. He may have intended to reply later. Equally, he may simply have chosen not to reply. The evidence proves none of these possibilities to the exclusion of the others.",
          ],
        },
        {
          heading: "The Presumption of Deliberate Silence",
          paras: [
            "Nevertheless, this Court cannot ignore the practical burden imposed upon the waiting party.",
            "The Plaintiff is left suspended between hope and speculation, neither of which the law regards as a healthy place to reside indefinitely.",
            "Accordingly, this Court establishes the Presumption of Deliberate Silence. Where a message has been read and the recipient thereafter demonstrates continued voluntary activity on the same device without responding within a reasonable time, the Court shall presume, for the limited purpose of protecting the Plaintiff's peace of mind, that the silence is deliberate.",
            "This presumption does not determine the Defendant's true state of mind. It merely allocates the burden of uncertainty.",
            "The presumption is expressly rebuttable. Should the Defendant subsequently provide a reasonable explanation for the delay, that explanation shall be assessed on its own merits.",
            "Until such explanation is forthcoming, however, the Plaintiff shall not be expected to remain indefinitely in emotional suspense. The law values certainty. Where certainty cannot be achieved, it prefers a rebuttable presumption to endless speculation.",
          ],
        },
        {
          heading: "The Plaintiff's draft messages",
          paras: [
            "The Plaintiff tenders four drafted but unsent follow-up messages.",
            "The Court admits them into evidence.",
            "The drafts are relevant to demonstrate that the Plaintiff remained emotionally engaged with the exchange and actively contemplated further communication.",
            "They are not, however, proof of any particular emotional state. Draft messages may arise from frustration, hope, restraint, confusion, dignity, second thoughts or simple indecision. The Court assigns them evidential value only as contemporaneous reflections of engagement.",
          ],
        },
        {
          heading: "Application",
          paras: [
            "Applying these principles, the Court finds that the Defendant's gym selfie did not amount to a reply.",
            "It did, however, demonstrate that the Defendant possessed both awareness of the Plaintiff's communication and the practical ability to respond.",
            "In the absence of any explanation from the Defendant, the Presumption of Deliberate Silence arises.",
            "The Plaintiff is therefore entitled, in law, to proceed upon the footing that no reply is forthcoming unless and until the Defendant himself rebuts that presumption.",
          ],
        },
      ],
      postscript: {
        heading: "Judicial Observation",
        paras: [
          "The law cannot compel another to answer. It can, however, release one from waiting forever.",
        ],
      },
      orderIntro: "IT IS ORDERED THAT:",
      order: [
        "The Defendant's publication of a gym selfie shall not constitute a reply in law.",
        "The Presumption of Deliberate Silence is declared to arise on the facts of this matter.",
        "The Plaintiff is advised to regard the Defendant's silence as presently intentional, without prejudice to any explanation the Defendant may later provide.",
        "The Plaintiff's unsent draft messages are admitted into evidence for the limited purpose set out in this judgment.",
        "No order as to costs.",
      ],
      stamp: "SILENCE PRESUMED DELIBERATE",
      stampTone: "declared",
      closing: "Judgment accordingly. · Lee Que, Judge of the Court of Affections",
    },
  },
  {
    id: "col-04",
    no: "CoA 04/2026",
    parties: ["Cocoa Butter", "Cold Front"],
    charge: "Recidivism. Seasonal return with intent to lurk.",
    heardOn: "10 July 2026",
    issues: [
      "Whether the Defendant's winter return discloses new facts warranting reconsideration of re-entry.",
      "The evidential weight, if any, of a voice note of eight minutes concerning mostly the Defendant himself.",
    ],
    facts: [
      "The Defendant departed the relationship in summer citing a need to focus on himself. The focus, on the evidence, was brief.",
      "In the first week of June the Defendant reappeared with the message 'you crossed my mind'. The Court observes that the mind in question crosses nobody until the weather turns.",
      "The Defendant offered no apology, no accounting and no growth. Only a voice note, eight minutes in length, mostly about himself.",
    ],
    margin: "8 min voice note?? exhibit A.",
    judgment: null,
  },
  {
    id: "col-05",
    no: "CoA 05/2026",
    parties: ["Glossy Lips", "Fine Print"],
    charge: "Fraudulent misrepresentation. Talking to a plurality.",
    heardOn: "13 July 2026",
    issues: [
      "Whether a duty of honesty arises before a relationship becomes official.",
      "Whether the maintenance of a roster is consistent with the representation 'not really seeing anyone'.",
    ],
    facts: [
      "The Defendant represented to the Plaintiff that they were 'just talking' and that he was 'not really seeing anyone'.",
      "Discovery revealed that the Defendant was, at the material time, also just talking to three further parties, one of whom believed herself to be his girlfriend.",
      "When confronted, the Defendant argued that since nothing was official, nothing was owed. The Court allowed this argument to be heard in full, for the record, and for the laughs.",
    ],
    margin: "a ROSTER. in this economy.",
    judgment: {
      deliveredOn: "18 July 2026",
      selfContained: true,
      sections: [
        {
          heading: "Introduction",
          paras: [
            "This matter concerns the increasingly common practice of representing oneself as romantically available to one person whilst simultaneously making substantially similar representations to several others.",
            "The Defendant contends that because no relationship had been declared \"official\", no duty of honesty arose.",
            "The Plaintiff submits that while exclusivity may await agreement, deception does not await commitment.",
          ],
        },
        {
          heading: "Statement of Facts",
          paras: [
            "It is common cause that the Defendant informed the Plaintiff that he was \"just talking\" and \"not really seeing anyone.\"",
            "It subsequently emerged that the Defendant was, during the same period, \"just talking\" to no fewer than three additional parties.",
            "One such party believed herself to be the Defendant's girlfriend.",
            "The Court pauses to observe that such a circumstance considerably weakens the Defendant's submission that he was \"not really seeing anyone.\"",
            "Upon confrontation, the Defendant argued that because nothing had been made official, no obligation of honesty existed.",
            "The Court afforded the Defendant every opportunity to develop this submission.",
            "It did not improve with elaboration.",
          ],
        },
        {
          heading: "Issues Before the Court",
          paras: [
            "The issues for determination are: (a) whether a duty of honesty arises during the talking stage; (b) whether maintaining multiple undisclosed romantic prospects is compatible with the representation that one is \"not really seeing anyone\"; and (c) whether the existence of what social media has termed \"a roster\" amounts to fraudulent misrepresentation where exclusivity has not been discussed.",
          ],
        },
        {
          heading: "Applicable Principles",
          paras: [
            "This Court has consistently recognised that while exclusivity requires agreement, honesty requires none.",
            "The law does not compel early commitment.",
            "It does, however, prohibit obtaining another's emotional investment through representations known to be materially incomplete.",
            "Silence is not ordinarily fraudulent.",
            "Selective disclosure often is.",
          ],
        },
        {
          heading: "Analysis",
          paras: [
            "The Defendant's principal defence rests upon the proposition that because no exclusive relationship existed, he remained free to pursue multiple romantic interests.",
            "That proposition is, in the abstract, correct.",
            "The difficulty lies elsewhere.",
            "The Defendant did not merely pursue multiple people.",
            "He affirmatively represented that he was \"not really seeing anyone.\"",
            "That statement cannot comfortably coexist with evidence that four separate women believed themselves to occupy a position of unique emotional significance.",
            "The Court is particularly troubled by the discovery that one member of the roster considered herself to be the Defendant's girlfriend.",
            "The Defendant's explanation requires the Court to conclude that a girlfriend is simultaneously \"no one.\"",
            "The Court respectfully declines the invitation.",
            "During argument, counsel for the Plaintiff referred to the arrangement as \"a roster.\"",
            "The Court accepts this terminology.",
            "A roster, by its nature, is evidence of organisation.",
            "Organisation demonstrates intention.",
            "Intention rebuts accident.",
            "The Defendant's conduct was therefore neither casual nor misunderstood.",
            "It was administratively efficient.",
            "This efficiency, while perhaps impressive, offers no legal defence.",
          ],
        },
        {
          heading: "Finding",
          paras: [
            "The Court finds that the Defendant materially misrepresented his romantic circumstances.",
            "Although no duty of exclusivity existed, a duty not to deceive plainly did.",
            "The Defendant is accordingly liable for fraudulent emotional misrepresentation.",
          ],
        },
        {
          heading: "Jurisdictional Note",
          unnumbered: true,
          paras: [
            "This Court possesses no authority to compel monogamy, maturity, or self-awareness. It may determine only whether the Plaintiff was misled and grant such relief as restores, so far as possible, her peace of mind.",
          ],
        },
      ],
      orderIntro: "IT IS ORDERED THAT:",
      order: [
        "The Plaintiff is declared to have been materially misled.",
        "The Defendant's submission that \"nothing was official\" is rejected as a complete defence to dishonest representations.",
        "The Court declares that maintaining an undisclosed roster while representing oneself as \"not really seeing anyone\" constitutes Fraudulent Emotional Misrepresentation.",
        "The Defendant is sentenced to immediate removal from the Plaintiff's contacts, accompanied by blocking, muting, archiving, ignoring, or laughing, as circumstances require.",
        "The Registrar shall report this decision as authority for what shall henceforth be known as the Roster Rule, namely: a person may date multiple people. A person may not falsely represent that there are no others while actively maintaining a roster.",
        "The Registrar is directed to close this file permanently.",
      ],
      stamp: "FRAUDULENT EMOTIONAL MISREPRESENTATION",
      stampTone: "guilty",
      closing: "COURT ADJOURNED.",
    },
  },
  {
    id: "col-08",
    no: "CoA 08/2026",
    parties: ["Pearl Earrings", "Double Tap"],
    charge: "Persistent digital engagement without communication. Ambiguity in the first degree.",
    heardOn: "18 July 2026",
    issues: [],
    facts: [
      "The Plaintiff and the Defendant communicated consistently over a period of several months. The conversations were frequent, amicable, and gave rise to a reasonable expectation that the acquaintance was progressing naturally.",
      "In due course, direct communication between the parties diminished and eventually ceased. No disagreement occurred, no explanation was offered, and no express conclusion was communicated by either party.",
      "Notwithstanding the cessation of conversation, the Defendant remained an active presence in the Plaintiff's digital life. He consistently viewed and liked her Instagram stories, reacted to her posts, and occasionally engaged with her reels.",
      "Such engagement continued over an extended period, despite the Defendant making no attempt to resume actual conversation or otherwise clarify his intentions.",
      "The Plaintiff was left uncertain whether the Defendant's repeated digital interactions constituted an invitation to renewed communication, a mere acknowledgment of her existence, or simply habitual social media conduct devoid of legal significance.",
      "Finding herself unable to distinguish between genuine interest and algorithmic affection, the Plaintiff declined to initiate contact and instead approached this Honourable Court for declaratory relief.",
    ],
    margin: "he has the messaging function. it works.",
    judgment: {
      deliveredOn: "18 July 2026",
      restartNumbering: true,
      sections: [
        {
          heading: "Introduction",
          paras: [
            "This matter concerns the legal significance, if any, of repeated digital engagement between parties whose direct communication has otherwise ceased.",
            "The Plaintiff does not contend that a story like constitutes a declaration of love. Nor does she submit that every digital interaction carries romantic consequence. Her complaint is narrower. It is that the Defendant chose to remain consistently present whilst refusing to become meaningfully available.",
          ],
        },
        {
          heading: "Analysis",
          paras: [
            "The Court begins by rejecting the proposition that Instagram engagement possesses an inherently romantic character. Story likes are exchanged daily between friends, colleagues, relatives, strangers, former classmates, celebrities, and persons who simply appreciated an amusing photograph. Standing alone, they prove nothing.",
            "It follows that no Court could reasonably infer romantic intention merely because one party repeatedly engaged with another's online content. To hold otherwise would plunge this jurisdiction into complete administrative collapse.",
            "The enquiry therefore cannot concern the digital act itself. It must concern the relationship in which that act occurred.",
            "This Court has previously held in Pink Hair v Maybe (CoA 01/2026) that conduct seldom perjures itself. That principle remains sound. It does not, however, permit conduct to be divorced from context. Conduct without context is merely movement. Context gives conduct meaning.",
            "Prior to the cessation of communication, the parties had spoken consistently over several months. When those conversations ended, the Defendant nevertheless remained an active participant in the Plaintiff's digital life. He viewed her stories. He liked them. He reacted to her content. He did everything except communicate.",
            "The Defendant's conduct neither invited conversation nor brought the previous one to an honourable conclusion. Instead, it occupied a curious middle ground in which visibility was maintained while accountability was withheld.",
            "The Court observes that ambiguity has become one of the preferred currencies of modern romance. It demands little effort. It preserves every option. It allows one to remain memorable without becoming responsible. The law has never looked favourably upon such arrangements.",
          ],
        },
        {
          heading: "Principle Established",
          paras: [
            "The Court accordingly establishes the Principle of Contextual Interpretation. Digital conduct shall never be interpreted in isolation. Its significance arises entirely from the history and relationship of the parties. A story like may therefore be meaningless between strangers and deeply significant between former lovers. The act itself does not change. Its context does.",
            "The Court further holds that repeated passive engagement cannot, without more, discharge the responsibilities of ordinary communication. Presence is not conversation. Visibility is not clarity. Attention is not intention.",
          ],
        },
        {
          heading: "Application",
          paras: [
            "The Plaintiff was not unreasonable in questioning the Defendant's intentions. His conduct was sufficiently consistent to invite curiosity. It was not sufficiently meaningful to justify expectation.",
            "The Defendant appears to have mistaken continued digital visibility for continued participation in the Plaintiff's life. They are not the same. The law recognises that one may observe another's life from a distance. It does not recognise observation as communication.",
          ],
        },
      ],
      postscript: {
        heading: "Judicial Observation",
        paras: [
          "The Court is not persuaded that every notification deserves interpretation. Some merely deserve acknowledgment. Others deserve nothing at all.",
        ],
      },
      orderIntro: "IT IS ORDERED THAT:",
      order: [
        "The Defendant's repeated engagement with the Plaintiff's digital content shall not be construed as evidence of renewed romantic intention.",
        "The Court declares that passive digital interaction, without meaningful communication, is incapable of creating any reasonable expectation that a relationship is being revived.",
        "The Plaintiff is advised to attribute no greater significance to future story likes than the platform itself requires to produce them.",
        "Should the Defendant genuinely wish to resume communication, he remains at liberty to employ the messaging function provided for precisely that purpose.",
        "The Plaintiff is encouraged to preserve neither hope nor resentment where the evidence supports only ambiguity.",
      ],
      stamp: "ATTENTION IS NOT INTENTION",
      stampTone: "declared",
      closing: "Judgment accordingly.",
    },
  },

  {
    "id": "col-06",
    "no": "CoA 06/2026",
    "parties": [
      "Freeform Locks",
      "Waiting Room and Midnight Ring"
    ],
    "charge": "Negligent emotional non-disclosure. A dispute of timing rather than villains.",
    "heardOn": "10 July 2026",
    "issues": [],
    "facts": [
      "During approximately November 2024, the Plaintiff, Freeform Locks, and the First Defendant, Waiting Room, entered into a long-distance romantic relationship, notwithstanding that the parties had never met in person.",
      "Throughout the relationship, the Plaintiff consistently represented that the parties would one day enjoy a prosperous future together, frequently referring to this anticipated future as \"the vision.\"",
      "In or about May 2025, shortly after the Defendant commenced her university studies, the Plaintiff informed the Defendant that he was not where he wished to be in life financially and emotionally.",
      "The Plaintiff accordingly proposed that the relationship be suspended while he withdrew from active communication in order to improve himself.",
      "Although the Plaintiff requested that the Defendant wait for him, he expressly acknowledged that such a request was unreasonable and further stated that, should the Defendant move on during his absence, he would understand.",
      "Following the suspension of the relationship, the Plaintiff largely disappeared from the Defendant's life. The Defendant remained emotionally attached for several months and continued hoping for renewed communication.",
      "After an extended period of silence, the Defendant met one Midnight Ring and entered into a new romantic relationship.",
      "Approximately one year after the parties had suspended their relationship, the Plaintiff unexpectedly resumed communication.",
      "At the time of the Plaintiff's return, the Defendant and Midnight Ring were experiencing difficulties and were not actively communicating following a misunderstanding. Believing that relationship to have effectively ended, the Defendant did not disclose its existence to the Plaintiff.",
      "Discussions between the parties resumed, creating the impression that the previous relationship might continue from where it had been suspended.",
      "Shortly thereafter, however, the Defendant reconciled with Midnight Ring following the funeral of her grandmother. Although the Defendant intended to inform the Plaintiff of these developments, she repeatedly postponed the conversation, drafting but never sending several messages explaining the situation.",
      "On 17 June 2026, the Defendant publicly celebrated her first anniversary with Midnight Ring. The Plaintiff learned for the first time that the Defendant had, throughout their renewed discussions, been involved in another relationship.",
      "The Plaintiff alleges that he was thereby misled into believing that no competing romantic relationship existed and that, had he known the true position, he would have conducted himself differently.",
      "Shortly thereafter, the Defendant's relationship with Midnight Ring came to an end, whereupon communication between the Plaintiff and Defendant resumed.",
      "Following the resumption of communication, the Plaintiff became aware that the Defendant and Midnight Ring had maintained occasional contact notwithstanding the termination of their relationship.",
      "Concerned by the unfinished nature of that previous relationship, the Plaintiff repeatedly enquired whether Midnight Ring had made any attempt to re-enter the Defendant's life.",
      "The Defendant consistently maintained that the previous relationship had concluded and that no renewed communication had taken place.",
      "At approximately 02:43 on a date subsequent to the resumption of communications, Midnight Ring placed a telephone call to the Defendant.",
      "The call went unanswered owing to the Defendant's device being on silent. No voicemail or subsequent explanation followed.",
      "Upon discovering the missed call the following morning, the Defendant acknowledged being curious as to its purpose but resolved not to return the call.",
      "The Plaintiff contends that the Second Defendant's unexplained late-night communication constitutes an unlawful disturbance of ongoing emotional negotiations and has materially undermined confidence in the continued viability of \"the vision.\""
    ],
    "margin": "everyone cared. everyone hesitated. everyone spoke too late.",
    "judgment": {
      "deliveredOn": "19 July 2026",
      "restartNumbering": true,
      "sections": [
        {
          "heading": "Introduction",
          "paras": [
            "The present matter concerns a species of romantic dispute that has become increasingly common in the digital age, namely, whether a person who voluntarily releases another from the obligation of waiting may later complain when that permission is acted upon, and whether subsequent silence concerning intervening relationships amounts to actionable emotional misrepresentation.",
            "Unlike many matters previously decided by this Court, this litigation is remarkable for the absence of villains. There are no allegations of simultaneous dating, fraudulent exclusivity, concealed rosters, or promises made to multiple parties. Rather, this case presents the quieter tragedy of timing: two individuals who cared for one another but whose lives proceeded in different directions after one consciously stepped away.",
            "The Plaintiff, Freeform Locks, contends that the First Defendant, Waiting Room, misled him upon his return by allowing renewed emotional negotiations to proceed without disclosing the existence of another relationship. The Defendant accepts that disclosure ought eventually to have been made but argues that, at the material time, she honestly believed the subsequent relationship had already come to an end. She further submits that the Plaintiff himself expressly released her from any obligation to remain emotionally available during his absence.",
            "The Second Defendant, Midnight Ring, occupies an unusual position. No wrongdoing is alleged against him personally. He neither knew of the Plaintiff's renewed communications nor interfered with them. His only involvement was that he existed, reconciled with the First Defendant following a family bereavement, and much later placed a telephone call after the relationship had ended. Yet his presence lies at the factual centre of the dispute.",
            "The Court is therefore asked to determine not merely whether someone behaved imperfectly, but whether imperfect conduct gives rise to legal responsibility within the jurisprudence of affection.",
            "In doing so, this Court must once again remind itself that its jurisdiction is not to reward the person who loved more deeply nor to punish the one who suffered less. Its function is to determine whether the conduct complained of offends those principles of fairness, honesty, and emotional reasonableness previously developed by this Court.",
            "Relationships are rarely linear. They pause, resume, deteriorate, reconcile, and sometimes overlap not because of deception but because human beings themselves are uncertain. The law cannot remove that uncertainty. It can only determine which party ought fairly to bear its consequences."
          ]
        },
        {
          "heading": "Jurisdiction of the Court",
          "paras": [
            "This Court derives its jurisdiction from the inherent power of the Court of Affections to determine disputes arising from emotional dealings, romantic representations, relational expectations, and conduct affecting the peace of mind of the parties.",
            "Although its orders carry no legal force beyond the realm of common sense and public amusement, the Court has consistently maintained that emotional disputes benefit from principled reasoning rather than retrospective bitterness.",
            "The Court therefore concerns itself not with heartbreak itself, for heartbreak is often inevitable, but with whether that heartbreak resulted from conduct falling below the standard expected of a reasonable participant in modern romantic society."
          ]
        },
        {
          "heading": "Issues Before the Court",
          "paras": [
            "The issues requiring determination are the following: (a) whether a party who expressly releases another from the obligation of waiting retains a legal entitlement to complain when that permission is exercised; (b) whether the First Defendant's failure to disclose the existence of Midnight Ring during renewed emotional negotiations amounted to a material misrepresentation; (c) whether the First Defendant's drafted but unsent explanatory messages are admissible as evidence of intention or merely evidence of indecision; (d) whether Midnight Ring bears any legal or moral responsibility for the emotional consequences arising between the Plaintiff and the First Defendant; (e) whether \"the vision\" constituted a legally protectable relational expectation after the relationship had been voluntarily suspended; and (f) depending upon the answers to the foregoing questions, what remedy, if any, ought properly to be granted."
          ]
        },
        {
          "heading": "Applicable Principles: The Objective Theory of Romantic Conduct",
          "paras": [
            "This Court has consistently held that romantic disputes are determined not by private intentions but by outward conduct. Human beings possess no lawful entitlement to another person's unspoken thoughts. The law therefore examines what parties did, rather than what they secretly meant.",
            "In Pink Hair v Maybe CoA 01/2026, this Court observed that conduct seldom perjures itself. The principle recognises that while words may fluctuate according to convenience, sustained conduct ordinarily provides the most reliable evidence of a person's position.",
            "Nevertheless, conduct is not interpreted in isolation. The Court applies the Reasonable Flirt Standard, asking whether a reasonable person, possessed of ordinary emotional resilience and average romantic experience, would draw the inference advanced by the party relying upon that conduct."
          ]
        },
        {
          "heading": "The Three Branch Principles",
          "paras": [
            "The Court's jurisprudence recognises three governing principles when determining romantic liability.",
            "The Branch of Representation: where one party creates an objectively reasonable impression through words or conduct, that party bears responsibility for the expectations naturally arising therefrom. This principle was applied in Glossy Lips v Fine Print CoA 05/2026, where the Defendant represented himself as \"not really seeing anyone\" whilst simultaneously maintaining several parallel romantic negotiations. The Court held that although exclusivity had not formally arisen, honesty had.",
            "The Branch of Reliance: a representation acquires legal significance only where another party reasonably relies upon it. Not every misunderstanding creates liability. The law protects reliance that is objectively reasonable, not every hope entertained by an optimistic heart.",
            "The Branch of Responsibility: each adult remains responsible for protecting their own emotional welfare. This Court has repeatedly refused invitations to transform disappointment into liability. The judiciary may identify misleading conduct. It cannot eliminate uncertainty from romance itself."
          ]
        },
        {
          "heading": "The Master Rule",
          "paras": [
            "Flowing from these principles is what has become known as the Master Rule of the Court of Affections: no person may simultaneously preserve another's hope whilst refusing that person sufficient truth to make an informed emotional decision.",
            "This rule does not compel love. It compels clarity. Its object is neither romance nor reconciliation. Its object is informed consent to emotional investment."
          ]
        },
        {
          "heading": "The Duty of Honest Withdrawal",
          "paras": [
            "Modern romantic relationships frequently end without formal ceremony. The Court does not insist that every relationship conclude by affidavit. Nevertheless, where one party knowingly permits another to continue investing emotionally whilst withholding material information, the law intervenes.",
            "Silence is ordinarily neutral. Silence becomes legally significant only where it allows another person reasonably to labour under a mistaken impression which the silent party knows, or reasonably ought to know, exists."
          ]
        },
        {
          "heading": "The Principle of Independent Third Parties",
          "paras": [
            "Liability does not lightly attach to persons who are strangers to an existing emotional dispute. Unless an individual knowingly interferes with an existing relationship or knowingly assists another's deception, they incur no liability merely by existing, communicating, or expressing affection.",
            "The law punishes deception. It does not punish coincidence."
          ]
        },
        {
          "heading": "The Principle Against Judicial Mind-Reading",
          "paras": [
            "Finally, this Court reaffirms perhaps its most important limitation, stated most clearly in Butterfly Clips v Gym Selfie CoA 03/2026: this Court shall not infer intention where the evidence equally supports multiple reasonable explanations. Romantic litigation is sufficiently difficult without the judiciary pretending to read minds.",
            "The Court therefore declines invitations to speculate where several innocent explanations remain equally plausible. Findings must rest upon evidence. Never imagination."
          ]
        },
        {
          "heading": "Analysis: Whether Freeform Locks was Misled",
          "paras": [
            "The Plaintiff submits that he resumed communication with the First Defendant upon the objectively reasonable belief that she was emotionally available and unattached. He argues that, had he known she remained in an ongoing relationship with Midnight Ring, he would not have reopened negotiations, invested emotional energy, or resumed discussions concerning what he repeatedly described as \"the vision.\" His complaint is therefore not that the Defendant chose another. His complaint is that she permitted him to negotiate under a mistaken understanding of reality.",
            "The Court accepts that the Plaintiff's grievance is legally recognisable. It is not founded upon jealousy. Nor upon entitlement. It is founded upon information. There exists a meaningful distinction between rejecting a person after full disclosure and inviting that person into renewed emotional negotiations whilst material facts remain undisclosed. The law concerns itself with the latter.",
            "The evidence demonstrates that, when discussions resumed, the Defendant did not disclose the existence of Midnight Ring. Equally, she did not falsely state that no such relationship existed. The Court therefore distinguishes between active misrepresentation and passive omission. No evidence suggests that the Defendant fabricated facts. Rather, she postponed revealing them. That distinction is legally significant."
          ]
        },
        {
          "heading": "Did the Plaintiff Possess a Reasonable Expectation?",
          "paras": [
            "The Court must next determine whether the Plaintiff was entitled to assume exclusivity merely because communication resumed. The answer is no. This Court has never recognised renewed conversation as automatically reviving a suspended relationship. Indeed, the Plaintiff himself had earlier stated, both candidly and commendably, that asking the Defendant to wait would be unreasonable, and that he would understand if she moved on. Those words were not ceremonial. They carried legal consequences.",
            "By expressly acknowledging the possibility that the Defendant might move on, the Plaintiff accepted the legal risk that, upon his eventual return, circumstances might have changed. He cannot now complain merely because that risk materialised. The law does not protect parties from the foreseeable consequences of their own voluntary decisions."
          ]
        },
        {
          "heading": "The Doctrine of Released Waiting",
          "paras": [
            "One cannot simultaneously release another from obligation while expecting that obligation to continue unchanged. To hold otherwise would transform permission into a trap.",
            "The Court therefore establishes the Doctrine of Released Waiting: where (a) one party voluntarily suspends a relationship; (b) requests time away for personal development; (c) expressly acknowledges that waiting would be unreasonable; and (d) communicates that the other party may move on without wrongdoing, the releasing party relinquishes any entitlement to complain merely because that permission is exercised.",
            "Such permission is not symbolic. It has legal effect. The First Defendant acted precisely within the permission the Plaintiff himself granted, and committed no wrong in entering a relationship with Midnight Ring."
          ]
        },
        {
          "heading": "The Legal Effect of \"The Vision\"",
          "paras": [
            "Considerable reliance was placed upon repeated references to \"the vision.\" The Plaintiff described this future in optimistic terms and presented it as the destination toward which both parties would one day travel. The Court accepts that the vision was sincerely held. Unfortunately for the Plaintiff, sincerity alone does not create legal rights.",
            "The Court holds that the vision survived, but only as hope. It did not survive as entitlement. Hope enjoys moral dignity. Entitlement attracts legal protection. The law must distinguish the two.",
            "A future imagined together is not equivalent to a present legal interest. Hope, however beautiful, remains incapable of registration in the Registry of this Court. It cannot be mortgaged. It cannot be inherited. It cannot prevent another person from continuing with life after an indefinite suspension.",
            "The Court therefore holds that \"the vision\" created aspiration, not obligation. It supplied emotional motivation. It did not freeze the Defendant's future while the Plaintiff pursued his own."
          ]
        },
        {
          "heading": "Did Waiting Room Owe a Duty to Disclose?",
          "paras": [
            "Although the Plaintiff possessed no proprietary interest in the Defendant's future, the matter does not end there. The Court must still determine whether, once discussions resumed, the Defendant assumed a duty to disclose facts which she knew were materially relevant to those discussions. Here the Court answers in the affirmative.",
            "Once the Defendant became aware that discussions were progressing beyond casual conversation and into the possibility of renewing what had previously existed, ordinary honesty required disclosure that another relationship presently existed. That duty arose not because the Plaintiff possessed rights over her. It arose because meaningful negotiations cannot proceed fairly where one participant lacks information fundamental to deciding whether to continue.",
            "The Defendant herself recognised this obligation. The evidence establishes that she drafted several messages explaining the existence of Midnight Ring. Those drafts were never sent. The Court attaches considerable weight to this fact. One does not repeatedly compose explanations for duties one does not believe exist.",
            "The unsent drafts therefore constitute compelling evidence, not of guilt, but of contemporaneous appreciation that disclosure ought eventually to occur. The failure lay not in recognising the obligation. The failure lay in postponing its performance until circumstances performed it instead."
          ]
        },
        {
          "heading": "Analysis of the First Defendant: Waiting Room's Position",
          "paras": [
            "Unlike many litigants appearing before this Court, the First Defendant does not contend that she owed no duty whatsoever. Nor does she deny that disclosure ought eventually to have occurred. Her defence is considerably narrower. She submits that events unfolded more quickly, and more emotionally, than she was capable of managing.",
            "The Court accepts that submission partially. It is important to distinguish between dishonesty and avoidance. The two frequently produce identical outcomes. They rarely arise from identical motives.",
            "There is no evidence that the Defendant deliberately engineered a deception. She did not simultaneously promise exclusivity to two people. She did not deny Midnight Ring's existence when asked. She did not manufacture falsehoods. Instead, she delayed an increasingly uncomfortable conversation until circumstances exposed the truth without her assistance.",
            "Courts must resist the temptation to evaluate human behaviour with the clarity that exists only after events have concluded. At the material time, the Defendant had resumed communication with someone she once genuinely loved; believed another relationship had effectively ended; unexpectedly reconciled with Midnight Ring following the death of her grandmother; intended to explain everything; and repeatedly failed to do so.",
            "None of those facts excuses the omission. All of them explain it. The distinction matters."
          ]
        },
        {
          "heading": "The Funeral",
          "paras": [
            "The evidence establishes that reconciliation with Midnight Ring occurred shortly after the funeral of the Defendant's grandmother. The Court considers this fact carefully. Bereavement has long been recognised as affecting judgment, priorities and emotional decision-making. The law cannot pretend that grief operates according to convenient procedural timelines.",
            "Nevertheless, grief does not indefinitely suspend duties owed to others. It may postpone them. It does not extinguish them.",
            "Once reconciliation occurred, the Defendant's legal position altered immediately. What had previously been uncertainty became fact. What had previously been premature to disclose became necessary to disclose. From that moment onward, each day that passed rendered continued silence progressively less reasonable."
          ]
        },
        {
          "heading": "The Drafted Messages and the Draft Message Rule",
          "paras": [
            "Much emphasis was placed upon the numerous draft messages prepared but never transmitted. The drafts reveal three things. First, the Defendant appreciated that disclosure was necessary. Second, she wished to minimise the Plaintiff's hurt. Third, and perhaps most importantly, she hoped circumstances would somehow relieve her of having to deliver painful news herself.",
            "Experience teaches this Court that avoided conversations possess an extraordinary ability to schedule themselves. Usually at the worst possible moment.",
            "The Court accordingly establishes the Draft Message Rule: drafted but unsent communications are admissible as evidence of intention. They are not evidence that communication actually occurred. Nor do they discharge duties requiring disclosure. The law rewards honesty expressed, not merely honesty contemplated.",
            "A drafted explanation remains legally indistinguishable from silence until sent."
          ]
        },
        {
          "heading": "The Anniversary Post",
          "paras": [
            "The decisive moment arrived on 17 June 2026. Rather than learning the truth privately from the Defendant herself, the Plaintiff learned it publicly through the Defendant's anniversary celebration.",
            "The Court attaches considerable significance to this fact. Not because social media possesses magical legal force. It does not. Rather because the method of discovery deprived the Plaintiff of the dignity ordinarily accompanying honest disclosure.",
            "The Plaintiff was not merely informed. He was surprised. There exists a material difference.",
            "The Court therefore holds that while the Defendant acted lawfully in reconciling with Midnight Ring, she acted unreasonably in permitting the Plaintiff to discover that reconciliation through public celebration rather than private honesty."
          ]
        },
        {
          "heading": "Was the Plaintiff Misled?",
          "paras": [
            "Counsel for the Plaintiff repeatedly characterised the Defendant's conduct as fraudulent. The Court cannot agree. Fraud requires intention to deceive. The evidence before this Court establishes hesitation rather than manipulation.",
            "Yet the absence of fraud does not conclude the enquiry. One may unintentionally create a materially misleading impression. Indeed, much emotional harm arises not from lies, but from truths delivered too late.",
            "The Defendant's omission therefore constituted negligent emotional non-disclosure, rather than deliberate emotional deception. That distinction will become important for future cases."
          ]
        },
        {
          "heading": "The Doctrine of Material Emotional Disclosure",
          "paras": [
            "The Court accordingly recognises a further principle within the common law of affection. Where (a) previously estranged romantic parties resume negotiations with a realistic possibility of reconciliation; (b) one party knows of facts which would materially influence the other's decision whether to continue; and (c) no compelling reason justifies continued silence, fairness requires disclosure within a reasonable time.",
            "The doctrine does not compel immediate confession of every past romance. Nor does it abolish privacy. Its purpose is narrower. It prevents emotional negotiations from proceeding upon assumptions which one party already knows to be materially incomplete.",
            "Applying that doctrine to the present facts, the Court concludes that Waiting Room's omission was neither malicious nor fraudulent. It was, however, unfair. Her conduct therefore falls below the standard expected by this Court."
          ]
        },
        {
          "heading": "Analysis of the Second Defendant: Midnight Ring's Position",
          "paras": [
            "The Second Defendant occupies perhaps the most unusual position ever presented before this Court. He stands cited as a Defendant despite there being no evidence that he knew these proceedings were unfolding around him. Indeed, the evidence establishes precisely the opposite.",
            "Midnight Ring knew nothing of the Plaintiff. He did not know that communication between the Plaintiff and the First Defendant had resumed. He did not know that emotional negotiations were allegedly underway. He did not know that his existence had become central to another man's litigation.",
            "One cannot intentionally interfere with proceedings of which one is wholly unaware. The law has never imposed liability for accidental participation in another person's emotional circumstances.",
            "The Plaintiff's complaint against Midnight Ring ultimately reduces to one act: he placed a telephone call. Standing alone, that conduct is incapable of attracting liability. Former partners remain free to communicate unless some independent legal or moral obligation prohibits it. This Court declines to create a rule rendering ex-partners perpetual strangers upon pain of litigation. Such a rule would be both unrealistic and impossible to administer.",
            "The Plaintiff suggested that the timing of the call, during the early hours of the morning, demonstrates improper conduct. The Court disagrees. Poor timing is not equivalent to unlawful interference. Annoying behaviour is not necessarily actionable behaviour.",
            "There exists no evidence that Midnight Ring intended to undermine any existing relationship. Nor is there evidence that he encouraged the First Defendant to conceal information from the Plaintiff. He simply called someone with whom he had previously shared a relationship. That relationship, whether wise or unwise, remained his own affair."
          ]
        },
        {
          "heading": "The Midnight Ring Principle",
          "paras": [
            "The Court therefore establishes the Midnight Ring Principle: a third party who is unaware of ongoing emotional negotiations between two others incurs no liability merely by communicating with one of them. Knowledge is the foundation of interference. Without knowledge, there can ordinarily be no intentional disruption.",
            "The Court therefore dismisses the Plaintiff's claim against Midnight Ring in its entirety. He leaves these proceedings without criticism."
          ]
        },
        {
          "heading": "The Court's Findings",
          "paras": [
            "First, the Plaintiff lawfully suspended the relationship and expressly released the Defendant from any obligation to wait. The Defendant therefore committed no wrong in entering a subsequent relationship.",
            "Secondly, when communication resumed, the Plaintiff possessed no legal entitlement to assume exclusivity merely because conversations had recommenced. Hope survived. Rights did not.",
            "Thirdly, once the Defendant reconciled with Midnight Ring, fairness required that fact to be disclosed within a reasonable time. Her repeated postponement of that conversation constituted negligent emotional non-disclosure.",
            "Fourthly, the Defendant's conduct did not amount to fraud. The Court finds no deliberate intention to deceive. Her omission arose from avoidance rather than manipulation. The law recognises the difference, though it excuses neither entirely.",
            "Fifthly, Midnight Ring bears no responsibility whatsoever for the Plaintiff's disappointment. The Plaintiff's true grievance lies not with the man who called, but with the silence that preceded the call."
          ]
        },
        {
          "heading": "Ratio Decidendi",
          "paras": [
            "The ratio of this decision may be stated thus: where one party voluntarily releases another from the obligation of waiting, that party relinquishes any complaint arising merely from the other person's decision to move on. However, should emotional negotiations later resume with a genuine prospect of reconciliation, each party assumes a duty to disclose facts materially affecting the other's decision whether to continue those negotiations. Failure to do so, though not necessarily fraudulent, may constitute negligent emotional non-disclosure."
          ]
        },
        {
          "heading": "Obiter Dicta",
          "paras": [
            "Romantic litigation frequently proceeds upon a mistaken search for villains. Life rarely provides them. More often it provides ordinary people making imperfect decisions under imperfect circumstances.",
            "The Court has no difficulty believing that the Plaintiff genuinely loved the Defendant. Nor does it doubt that the Defendant genuinely struggled with the conversations she avoided. Neither conclusion alters the law.",
            "The law does not punish people for finding love elsewhere. Nor does it reward those who return expecting time to have remained motionless.",
            "The Court repeats what it observed in earlier authority: this Court shall not infer intention where the evidence equally supports multiple reasonable explanations. Romantic litigation is sufficiently difficult without the judiciary pretending to read minds.",
            "Finally, the Court observes that \"the vision\" featured prominently throughout these proceedings. It was spoken of with sincerity, hope and conviction. The Court accepts all of that. It nevertheless concludes that a vision is an invitation to build a future, not a reservation preventing another person from living in the present."
          ]
        }
      ],
      "postscript": {
        "heading": "Postscript",
        "paras": [
          "This case will likely be remembered not for heartbreak, but for timing. The Plaintiff left because he wished to become the man he believed the Defendant deserved. The Defendant moved forward because she believed she had been given permission to do so. The Plaintiff returned. The Defendant hesitated. Midnight Ring called. None of these events, viewed in isolation, was unlawful. Together, they produced litigation.",
          "The Court therefore closes this file with one final observation: love often fails because people stop caring. This case is unusual. Here, it faltered because everyone cared, everyone hesitated, and everyone spoke a little too late."
        ]
      },
      "orderIntro": "Accordingly, it is ordered that:",
      "order": [
        "The Plaintiff's claim against the Second Defendant, Midnight Ring, is dismissed in its entirety.",
        "The Court declares that the First Defendant acted lawfully in entering a relationship with Midnight Ring after having been expressly released from any obligation to wait.",
        "The Court further declares that, once emotional negotiations resumed and reconciliation with Midnight Ring occurred, the First Defendant owed the Plaintiff a duty of material emotional disclosure, which duty was not fulfilled within a reasonable time.",
        "The Court finds that such omission constituted negligent emotional non-disclosure, but not fraudulent misrepresentation.",
        "The Plaintiff is advised to treat permissions once granted as permissions genuinely exercised, and not as promises silently preserved.",
        "The First Defendant is advised that difficult conversations postponed rarely become easier; they merely become public.",
        "Midnight Ring is excused from further attendance before this Court and is awarded the full benefit of his peace.",
        "No order is made compelling any party to resume, terminate, or reconsider any romantic relationship, this Court being mindful of the limits of its jurisdiction.",
        "Each party shall depart these proceedings with greater clarity than they possessed upon entering them."
      ],
      "stamp": "NEGLIGENT EMOTIONAL NON-DISCLOSURE",
      "stampTone": "declared",
      "closing": "Judgment accordingly. · Lee Que, Judge of the Court of Affections"
    }
  },
];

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
            onClick={() => setSent(true)}
            disabled={!story.trim()}
          >
            Lodge with the registrar
          </button>
          <p className="col-fineprint">
            The registry is not yet open. Your petition stays on this device for now.
            Follow Lee Que for the opening of court season.
          </p>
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

function Home({ onNav }) {
  const pending = CASES.filter((c) => !c.judgment).length;
  const decided = CASES.filter((c) => c.judgment).length;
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

function Registry({ onOpenCase, onOpenBook }) {
  const decided = CASES.filter((c) => c.judgment);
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

export default function CourtOfAffections() {
  const [page, setPage] = useState("home");
  const [openCase, setOpenCase] = useState(null);
  const [docMode, setDocMode] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);
  const current = CASES.find((c) => c.id === openCase);

  const go = (p) => { setOpenCase(null); setDocMode(false); setBookOpen(false); setPage(p); };
  const openFromRegistry = (id) => { setDocMode(true); setOpenCase(id); };

  return (
    <div className="col-root">
      <style>{css}</style>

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
          <Home onNav={go} />
        ) : page === "about" ? (
          <About />
        ) : page === "preamble" ? (
          <Preamble />
        ) : page === "petition" ? (
          <Petition />
        ) : page === "registry" ? (
          <Registry onOpenCase={openFromRegistry} onOpenBook={() => setBookOpen(true)} />
        ) : page === "roll" ? (
          <Docket
            cases={CASES.filter((c) => !c.judgment)}
            title="The Court Roll · Winter Session 2026"
            empty="The roll is clear. The Court is between heartbreaks."
            onOpen={setOpenCase}
          />
        ) : page === "reported" ? (
          <Docket
            cases={CASES.filter((c) => c.judgment)}
            title="Reported Decisions of the Court of Affections"
            empty="No judgments have been reported yet. The Court is considering, and the Court will not be rushed."
            onOpen={setOpenCase}
          />
        ) : (
          <Rules />
        )}

        <footer className="col-footer">
          <p>A Lee Que production · All rulings final · No correspondence will be entered into with defendants</p>
        </footer>
      </div>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&family=IM+Fell+English+SC&family=Courier+Prime:ital,wght@0,400;0,700;1,400&display=swap');

.col-root {
  min-height: 100vh;
  background: #DCD8CC;
  padding: 24px 12px 64px;
  font-family: 'Courier Prime', 'Courier New', monospace;
  color: #16150F;
}
.col-sheet {
  max-width: 760px;
  margin: 0 auto;
  background: #FBFAF6;
  border: 1px solid #C9C4B4;
  box-shadow: 0 2px 0 #C9C4B4, 0 14px 34px rgba(22,21,15,0.18);
  padding: 40px 28px 28px;
  position: relative;
}
.col-sheet::before {
  content: "";
  position: absolute;
  inset: 10px;
  border: 1px solid #E4E0D2;
  pointer-events: none;
}
.col-masthead { text-align: center; padding-bottom: 28px; border-bottom: 2px solid #16150F; margin-bottom: 8px; position: relative; }
.col-seal { display: flex; justify-content: center; margin-bottom: 10px; opacity: 0.9; }
.col-kicker {
  font-size: 11px; letter-spacing: 0.28em; text-transform: uppercase; color: #6E6A5C; margin: 0 0 6px;
}
.col-title {
  font-family: 'IM Fell English SC', serif;
  font-weight: 400;
  font-size: clamp(40px, 8vw, 64px);
  line-height: 1.02;
  margin: 4px 0 8px;
}
.col-presiding { font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; margin: 0 0 12px; }
.col-motto { font-family: 'IM Fell English', serif; font-style: italic; font-size: 17px; color: #3D3A31; margin: 0; }

.col-h3 {
  font-family: 'IM Fell English SC', serif;
  font-weight: 400;
  font-size: 24px;
  margin: 30px 0 12px;
  border-bottom: 1px solid #C9C4B4;
  padding-bottom: 4px;
}
.col-h3-center { text-align: center; border-bottom: none; }
.col-h3-center::after { content: ""; display: block; width: 64px; height: 1px; background: #C9C4B4; margin: 8px auto 0; }

.col-list { list-style: none; margin: 0; padding: 0; }
.col-row {
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  border-bottom: 1px dashed #C9C4B4;
  padding: 16px 8px;
  font-family: inherit;
  font-size: 14px;
  color: inherit;
  cursor: pointer;
  display: grid;
  grid-template-columns: 92px 1fr auto;
  grid-template-areas: "no parties open" "no charge open";
  gap: 2px 14px;
  align-items: center;
  transition: background 0.15s ease;
}
.col-row:hover, .col-row:focus-visible { background: #F1EEE2; }
.col-row:focus-visible { outline: 2px solid #23409F; outline-offset: -2px; }
.col-row-no { grid-area: no; color: #A61B29; font-weight: 700; font-size: 13px; }
.col-row-parties { grid-area: parties; font-family: 'IM Fell English', serif; font-size: 18px; }
.col-row-parties em { color: #A61B29; padding: 0 2px; }
.col-row-charge { grid-area: charge; font-size: 12.5px; color: #6E6A5C; }
.col-row-open { grid-area: open; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #23409F; white-space: nowrap; }

.col-file-toolbar { display: flex; justify-content: space-between; align-items: center; }
.col-headnote { margin: 4px 0 0; font-size: 13.5px; border-top: 1px solid #C9C4B4; }
.col-headnote-row { display: grid; grid-template-columns: 130px 1fr; gap: 12px; padding: 7px 0; border-bottom: 1px solid #E4E0D2; }
.col-headnote-row dt { text-transform: uppercase; letter-spacing: 0.1em; font-size: 11px; color: #6E6A5C; margin: 0; }
.col-headnote-row dd { margin: 0; }
.col-h3-judgment { text-align: center; border-bottom: 2px solid #16150F; font-size: 28px; letter-spacing: 0.06em; }
.col-coram-line { text-align: center; font-size: 13px; letter-spacing: 0.18em; text-transform: uppercase; margin: 0 0 18px; }
.col-h4 {
  font-family: 'IM Fell English SC', serif;
  font-weight: 400;
  font-size: 20px;
  margin: 24px 0 8px;
}

.col-whereas { letter-spacing: 0.01em; }
.col-preamble-verse { text-align: center; margin: 28px 0; }
.col-preamble-verse p {
  font-family: 'IM Fell English', serif;
  font-style: italic;
  font-size: 19px;
  line-height: 1.65;
  margin: 0;
}
.col-preamble-gap { margin-top: 18px !important; }
.col-session {
  text-align: center;
  font-family: 'IM Fell English SC', serif;
  font-size: 24px;
  color: #A61B29;
  margin: 30px 0 10px;
}

.col-rule { margin-bottom: 8px; }
.col-evidence-list { margin: 0 0 14px; padding-left: 34px; font-size: 14.5px; line-height: 1.75; }
.col-evidence-list li { margin: 0; }
.col-golden { margin-top: 14px; }

.col-registry-notice {
  max-width: 560px;
  margin: 36px auto 0;
  border: 1px solid #16150F;
  padding: 18px 20px 6px;
  position: relative;
  background: #F5F2E7;
}
.col-registry-notice::before {
  content: "";
  position: absolute;
  inset: 4px;
  border: 1px solid #C9C4B4;
  pointer-events: none;
}
.col-notice-title {
  text-align: center;
  font-size: 12px;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: #A61B29;
  margin: 0 0 12px;
  font-weight: 700;
}
.col-registry-notice .col-body { font-size: 13.5px; }

.col-authority { text-align: left; }
.col-auth-no { text-align: center; font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; color: #A61B29; font-weight: 700; margin: 18px 0 2px; }
.col-auth-title { font-family: 'IM Fell English', serif; font-weight: 400; font-size: 24px; text-align: center; margin: 0 0 2px; }
.col-auth-estab { text-align: center; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #6E6A5C; margin: 0 0 10px; }
.col-h4-small { font-size: 16px; border-bottom: 1px solid #E4E0D2; padding-bottom: 2px; }
.col-maxims { margin-top: 30px; }

.col-order-item { padding-left: 18px; }

@media print {
  .col-noprint, .col-petition, .col-footer, .col-seal { display: none !important; }
  .col-root { background: #FFFFFF; padding: 0; }
  .col-sheet { box-shadow: none; border: none; max-width: 100%; padding: 0; }
  .col-sheet::before { display: none; }
  .col-stamp-in { animation: none; }
}

.col-nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px 6px;
  padding: 12px 0 4px;
  border-bottom: 1px solid #C9C4B4;
}
.col-nav-item {
  background: none;
  border: 1px solid transparent;
  font-family: 'Courier Prime', monospace;
  font-size: 12px;
  letter-spacing: 0.04em;
  color: #16150F;
  padding: 6px 10px;
  cursor: pointer;
}
.col-nav-item:hover { background: #F1EEE2; }
.col-nav-item:focus-visible { outline: 2px solid #23409F; outline-offset: -2px; }
.col-nav-active { border: 1px solid #16150F; background: #F1EEE2; }

.col-page { padding-top: 4px; }
.col-empty { color: #6E6A5C; padding: 24px 0; }
.col-home { text-align: center; padding-top: 20px; }
.col-home .col-body { max-width: 520px; margin-left: auto; margin-right: auto; }
.col-home-stats { display: flex; justify-content: center; gap: 40px; margin: 26px 0; }
.col-stat { display: flex; flex-direction: column; align-items: center; gap: 2px; }
.col-stat-no { font-family: 'IM Fell English', serif; font-size: 44px; line-height: 1; color: #A61B29; }
.col-stat-label { font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #6E6A5C; }
.col-home-ctas { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; }
.col-btn-ghost { background: none; color: #16150F; border: 1px solid #16150F; }
.col-btn-ghost:hover:not(:disabled) { background: #16150F; color: #FBFAF6; }

.col-back {
  background: none; border: none; color: #23409F; font-family: inherit;
  font-size: 13px; cursor: pointer; padding: 12px 4px; letter-spacing: 0.04em;
}
.col-back:hover { text-decoration: underline; }
.col-file-head { margin: 8px 0 4px; }
.col-caseno { color: #A61B29; font-weight: 700; font-size: 14px; margin: 0 0 6px; }
.col-parties {
  font-family: 'IM Fell English', serif;
  font-weight: 400;
  font-size: clamp(24px, 5vw, 34px);
  line-height: 1.15;
  margin: 0 0 12px;
}
.col-v { color: #A61B29; padding: 0 10px; font-style: italic; }
.col-charge { font-size: 14px; margin: 0; }
.col-label { text-transform: uppercase; letter-spacing: 0.12em; font-size: 11.5px; color: #6E6A5C; margin-right: 6px; }

.col-body { font-size: 14.5px; line-height: 1.75; margin: 0 0 14px; }
.col-para-no { color: #A61B29; font-weight: 700; margin-right: 8px; }
.col-center { text-align: center; }

.col-margin {
  font-family: 'IM Fell English', serif;
  font-style: italic;
  color: #23409F;
  font-size: 16px;
  transform: rotate(-1.6deg);
  margin: 6px 0 0 auto;
  max-width: 320px;
  text-align: right;
}
.col-margin::before { content: "✎ "; }
.col-margin-center { margin: 14px auto 0; text-align: center; transform: rotate(-1.2deg); }

.col-reserved { text-align: center; padding-top: 20px; }
.col-reserved .col-body { max-width: 480px; margin-left: auto; margin-right: auto; }

.col-rule-cta { text-align: center; padding: 30px 0 14px; }
.col-btn {
  font-family: 'Courier Prime', monospace;
  font-size: 14px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  background: #16150F;
  color: #FBFAF6;
  border: none;
  padding: 14px 26px;
  cursor: pointer;
  transition: transform 0.12s ease, background 0.15s ease;
}
.col-btn:hover:not(:disabled) { background: #A61B29; transform: translateY(-1px); }
.col-btn:focus-visible { outline: 3px solid #23409F; outline-offset: 2px; }
.col-btn:disabled { opacity: 0.4; cursor: not-allowed; }

.col-stamp {
  display: inline-block;
  font-weight: 700;
  font-size: clamp(20px, 4.5vw, 30px);
  letter-spacing: 0.1em;
  border: 4px double currentColor;
  padding: 10px 20px;
  transform: rotate(-6deg) scale(1);
  margin: 8px 0 24px;
  opacity: 0.92;
  -webkit-mask-image: radial-gradient(circle at 30% 40%, black 60%, rgba(0,0,0,0.75));
  mask-image: radial-gradient(circle at 30% 40%, black 60%, rgba(0,0,0,0.75));
}
.col-stamp-small { font-size: 18px; padding: 6px 14px; margin: 0 0 16px; }
@media (prefers-reduced-motion: no-preference) {
  .col-stamp-in { animation: colSlam 0.35s cubic-bezier(0.2, 1.6, 0.4, 1) both; }
  @keyframes colSlam {
    0% { transform: rotate(-6deg) scale(2.4); opacity: 0; }
    70% { transform: rotate(-6deg) scale(0.94); opacity: 1; }
    100% { transform: rotate(-6deg) scale(1); opacity: 0.92; }
  }
}

.col-verse {
  border-left: 3px solid #A61B29;
  padding: 14px 18px;
  margin: 22px 0 16px;
  background: #F5F2E7;
}
.col-verse-title { font-size: 11px; letter-spacing: 0.24em; text-transform: uppercase; color: #6E6A5C; margin: 0 0 10px; }
.col-verse-line {
  font-family: 'IM Fell English', serif;
  font-style: italic;
  font-size: 19px;
  line-height: 1.6;
  margin: 0;
}
.col-signoff { font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; color: #A61B29; margin-top: 18px; }

.col-petition { margin-top: 44px; border-top: 2px solid #16150F; padding-top: 8px; }
.col-form { max-width: 520px; margin: 18px auto 0; display: flex; flex-direction: column; gap: 14px; align-items: stretch; text-align: left; }
.col-label-input { font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #6E6A5C; display: flex; flex-direction: column; gap: 6px; }
.col-input {
  font-family: 'Courier Prime', monospace;
  font-size: 14.5px;
  color: #16150F;
  background: #FFFFFF;
  border: 1px solid #C9C4B4;
  padding: 12px;
}
.col-input:focus-visible { outline: 2px solid #23409F; outline-offset: 0; }
.col-textarea { resize: vertical; }
.col-fineprint { font-size: 12px; color: #6E6A5C; line-height: 1.6; text-align: center; }
.col-received { text-align: center; padding: 12px 0; }

.col-footer {
  margin-top: 48px;
  border-top: 1px solid #C9C4B4;
  padding-top: 14px;
  text-align: center;
  font-size: 11.5px;
  letter-spacing: 0.08em;
  color: #6E6A5C;
}

@media (max-width: 560px) {
  .col-sheet { padding: 28px 16px 20px; }
  .col-row { grid-template-columns: 1fr; grid-template-areas: "no" "parties" "charge" "open"; gap: 4px; }
}
`;