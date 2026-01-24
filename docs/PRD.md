**Product Requirements Document**

**Everyday Health AI**

| Field | Value |
| :---- | :---- |
| Version | 1.0 |
| Date | January 23, 2026 |
| Status | Draft |
| Platform | Responsive Web Application (Mobile-First) |

# **1. Executive Summary**

Everyday Health is an AI-powered conversational health companion designed to make daily health tracking effortless. Unlike fitness apps focused on gamification and athletic performance, Everyday Health emphasizes maintenance, recovery, and symptom clarity for everyday people.

Through a simple conversational interface, users speak or type naturally about their day, sleep, diet, pain levels, and symptoms. The system interprets unstructured input, structures it into quantifiable metrics, provides calm encouragement, and surfaces accessible visual insights to help users understand their physical baseline and deviations from it.

**Core concept:** A subdued, agentic AI assistant for longitudinal physical health tracking via natural conversation.

# **2. Problem Statement**

## **2.1 Current Pain Points**

* Traditional health tracking apps require manual data entry across multiple fields and categories

* Users struggle to maintain consistent tracking habits due to friction and time investment

* People with chronic or undiagnosed conditions feel overwhelmed tracking complex symptom patterns

* Valuable health insights are lost because tracking feels burdensome

* No timely way to identify patterns or correlations in symptoms, treatments, and lifestyle factors

## **2.2 Opportunity**

Enable users to track their health through natural conversation, reducing friction while increasing consistency and insight quality. Convert the simple act of talking about your day into structured, actionable health data.

# **3. Product Principles**

1. **Subdued & Calming:** No loud colors, no gamification. The AI is a quiet observer, not a cheerleader.

2. **Unstructured to Structured:** The user speaks naturally; the AI converts “My knee hurts a bit more than yesterday” into Knee Pain: 3/5.

3. **Physical First:** While empathetic to mental state, the AI gently steers focus to physical manifestations (sleep, somatic symptoms, diet).

4. **Accessible Insights:** Data visualization must be glanceable. Trends over absolute numbers.

5. **Safe & Appropriately Scoped:** Guidance and education, never diagnosis. Strong escalation and disclaimers when needed.

# **4. Target Users & Personas**

## **4.1 Primary Persona: The Maintainer**

**Profile:** Early 40s, generally healthy but managing specific “wear and tear” issues (knee injury, bad back, occasional illness). Wants to stay mobile and healthy but is busy. Finds strict logging (calorie counting, rep counting) tedious.

Primary Needs:

* Quick, low-friction check-ins without complex forms

* Track specific injuries/pain levels to see if physical therapy is working

* Light encouragement and clarity on patterns (“worse sleep after late meals”)

* Gentle reminders for small routines (PT exercises, hydration)

## **4.2 Secondary Persona: The Detective (Phase 2 Focus)**

**Profile:** Suffering from chronic or undiagnosed condition (POTS, Lupus, Long COVID, unknown autoimmune issues). Overwhelmed by disparate symptoms. Feels doctors aren’t seeing the whole picture. Long gaps between appointments.

Primary Needs:

* Track complex, multi-dimensional symptom patterns without being overwhelmed

* Pattern recognition (e.g., “Flare-ups happen 2 days after eating gluten”)

* Prepare organized data for medical appointments (“What changed?” summaries)

* Remember what treatments have been tried and what has/hasn’t worked

# **5. Goals & Success Criteria**

## **5.1 Product Goals**

6. **Make tracking effortless:** Users talk naturally; AI converts to usable tracking without forms

7. **Support everyday health:** Sleep, nutrition, energy, pain, minor illness, recovery, basic exercise/rehab

8. **Enable understanding over time:** Especially for injuries or persistent/complex symptoms

9. **Present clear visibility:** Charts, trends, correlations, and readable timeline of entries

10. **Be safe and appropriately scoped:** Guidance and education, not diagnosis

## **5.2 Success Metrics**

| Metric | Target | Measurement |
| :---- | :---- | :---- |
| Activation | 60%+ | % of new users completing 2+ check-ins in first 3 days |
| Retention (D7) | 40%+ | % returning after 7 days |
| Retention (D30) | 25%+ | % returning after 30 days |
| Check-in frequency | 5+/week | Average check-ins per active user per week |
| Tracking coverage | 4+ categories | Average # of tracked categories populated per week |
| Insight engagement | 50%+ | % of users viewing trends/insights weekly |
| Data accuracy | < 15% edit rate | % of AI-extracted fields users correct |
| User trust | 4.0+ / 5 | “This feels accurate and helpful” CSAT score |

# **6. Non-Goals (Explicit Boundaries)**

* **Not a replacement for clinicians:** No diagnosis or claims of medical certainty

* **Not a mental health therapy product:** Must safely handle mental-health mentions and route to appropriate resources

* **Not an athlete/fitness performance optimizer:** Light exercise tracking only, optional

* **Not a full EHR system:** No integrations required for MVP

# **7. Core User Flows**

## **7.1 Flow A: Daily Check-In (Minimal)**

*Design principle: Default to no interrogation. Follow-ups only for missing high-value signals.*

11. App opens to a single prompt: “Tell me anything you want about your day.”

12. User speaks 10–60 seconds or types freely.

13. AI asks 0–2 short follow-ups only when needed (“How was your knee pain 1–5?”).

14. AI confirms: “Here’s what I captured” with editable chips (sleep, pain, symptoms, meds, exercise).

15. User taps Save.

16. Dashboard updates.

### **Example: Brief Check-In**

**User:** “Knee feels good today, did my exercises.”

**AI:** “That’s great! Glad the exercises are helping. Anything else on your mind?”

**User:** “Nope, that’s it.”

**AI:** “Got it. Have a good day! ✓”

### **Example: Detailed Check-In**

**User:** “So the knee is still pretty painful, especially when I do the straight leg raises. I tried icing it afterward and that seemed to help a bit. Sleep was rough again, only about 5 hours. I think the pain woke me up around 3am.”

**AI:** “I’m sorry you’re dealing with that pain. I noted that straight leg raises are particularly painful and that ice seems to help. The sleep disruption at 3am is also logged. Have you tried taking pain medication before bed? Just curious since the sleep interruption seems linked to the pain.”

**User:** “Yeah, I took some ibuprofen last night but maybe not enough.”

**AI:** “Got it, noted that too. Hopefully tonight is better. Remember to be patient with the recovery—you’re doing the work.”

## **7.2 Flow B: Injury/Rehab Tracking**

17. User says: “Knee is sore today, did PT, felt better after stretching.”

18. AI extracts: knee pain score, swelling/stiffness flags, PT exercises performed, perceived response.

19. AI offers: “Want me to remind you on Tue/Thu?” + “Which exercises are in your plan?”

20. User sets a simple plan (exercise list + schedule).

21. Over time, user sees: pain trend, adherence trend, notes on what helped/hurt.

## **7.3 Flow C: Illness/Symptom Flare Logging**

22. User reports symptoms (fever, cough, fatigue), meds (ibuprofen), hydration, sleep.

23. AI extracts symptom set, severity, onset date, exposures, treatments tried.

24. AI provides safe guidance: “Here are general care steps; seek urgent care if X.”

25. Dashboard shows symptom duration and improvement trend.

## **7.4 Flow D: Retrospective Data Review**

26. User clicks “Insights” in navigation.

27. User sees a line graph of “Knee Pain” over the last 30 days overlaid with “PT Exercises Completed.”

28. System highlights: “Your knee pain tends to drop to a 2 on days following your stretches.”

# **8. Product Requirements**

## **8.1 Check-In Capture**

* Voice and text input (MVP ships text-first; voice strongly recommended)

* Configurable cadence: morning, evening, or anytime

* One primary prompt + optional follow-ups (max 2)

* “Edit captured data” before saving

* Response time: < 2 seconds for simple queries

## **8.2 Extraction & Structuring**

The AI converts freeform entries into structured data:

* Core daily metrics (see 8.3)

* Symptom events (name, severity 1–5, location, duration, notes)

* Treatments/interventions (what, when, dose if med, response)

* Optional tags (travel, stress, high activity, alcohol, new food)

* Confidence scoring + “needs confirmation” flags for low-confidence extractions

## **8.3 Tracking Categories (Initial Set)**

| Category | Type | Notes |
| :---- | :---- | :---- |
| Sleep quality | 1–5 scale | Required for baseline wellness |
| Sleep duration | Hours (optional) | Auto-extracted when mentioned |
| Energy level | 1–5 scale | Overall daily energy |
| Overall pain | 1–5 scale | General pain level |
| Body-part pain | 1–5 + location | E.g., knee, back, shoulder |
| Symptoms | Name + severity | Freeform → structured |
| Activity level | Low/Med/High | Not fitness-centric |
| Nutrition quality | 1–5 scale | Very lightweight tracking |
| Medications taken | Freeform → structured | Name, dose, time |
| PT/rehab adherence | Yes/No + exercises | Which exercises completed |

*Rating system: 5 = Excellent / No Pain, 1 = Poor / Severe Pain*

## **8.4 Insights & Presentation**

**Timeline Feed:** Each entry shows date/time + short AI-generated summary + captured metrics (expandable).

Charts:

* Trend lines for key metrics (7-day, 30-day, all-time views)

* Symptom frequency and severity over time

* Treatment adherence (if applicable)

* Correlation overlays (e.g., pain vs. PT completion)

**Weekly Summary:** “What changed this week?” — simple, non-prescriptive.

## **8.5 Reminders (Opt-In)**

* Lightweight reminders for routines (PT, hydration, meds if user requests)

* “Nudge” style: subtle, not naggy

## **8.6 Export (Phase 2)**

Generate clinician-friendly report (PDF): timeline summary, top symptoms, triggers, treatments tried, response notes.

# **9. AI Behavior Requirements**

*The “Subdued Assistant” personality*

## **9.1 Tone & Style**

* Calm, brief, supportive, low-drama

* Professional yet empathetic; not a cheerleader

* Adaptive: matches user’s communication style (brief vs. detailed)

* Non-judgmental: accepts all input neutrally

## **9.2 Follow-Up Behavior**

* At most 2 follow-ups per check-in (configurable to fewer)

* Prefer multiple choice / 1–5 scale when possible

* Only ask for missing high-value signals

## **9.3 Transparency**

* Always distinguish: what user said vs. AI inference

* Provide “Captured:” section that is editable before save

* Show confidence levels for ambiguous extractions

## **9.4 Safety Requirements**

* Clear disclaimers: educational, not diagnosis

* Encourage professional care when appropriate

* Escalation triggers for severe symptoms: chest pain, shortness of breath, neurological deficits, suicidal ideation

* Mental health mentions: route to appropriate resources (not deep engagement)

# **10. Technical Architecture**

## **10.1 Agentic Framework Overview**

To handle the complexity of natural language health tracking and the needs of the Detective persona, we use an Orchestrator-Workers architecture.

### **The Orchestrator**

* Primary LLM that interfaces with the user

* Determines intent: Is the user logging data? Asking for advice? Venting?

* Routes tasks to specialized worker agents

### **Worker Agents**

| Agent | Role | Capabilities |
| :---- | :---- | :---- |
| Scribe (Data Extractor) | Parses unstructured text into structured JSON | Database write access; extracts symptom, severity, time, duration |
| Analyst (Pattern Matcher) | Identifies trends in historical data | Runs nightly or on request; 30-day lookback |
| Researcher (External Knowledge) | Searches trusted medical databases | PubMed, Mayo Clinic; must cite sources; strict safety constraints |
| Reminder Agent | Manages notifications and nudges | Opt-in only; configurable frequency |
| Insight Generator | Creates weekly summaries and correlations | Non-prescriptive language; highlights patterns |

## **10.2 Frontend Requirements**

**Platform:** Responsive web application (mobile-first)

Key Views:

29. Check-in (default landing): single prompt + mic/text + Save

30. Dashboard: 3–5 charts maximum + weekly summary card

31. Log: chronological list with AI summaries + expandable details + search/filter

32. Plans (optional): PT routines, reminders

33. Settings: tracking categories, cadence, data export

## **10.3 Performance Targets**

* Chat response time: < 2 seconds for simple queries

* Dashboard load time: < 1 second

* 99.9% uptime

* Support for 10,000+ concurrent users (initial)

# **11. Data Model (Conceptual)**

### **Entry**

* timestamp, raw_text/transcript, ai_summary, tags[]

### **DailyMetrics**

* sleep_quality (1-5), sleep_duration (hours), energy (1-5), nutrition_quality (1-5), activity_level (low/med/high), overall_pain (1-5)

### **SymptomEvent**

* symptom_name, severity (1-5), location, onset_date, duration, notes, confidence_score

### **TreatmentEvent**

* type (medication/PT/other), name, dose (optional), time, response (better/worse/none), notes

### **Condition/FocusArea**

* User-defined: e.g., “Knee rehab”, “Migraines”, “GI symptoms”

# **12. Safety, Privacy & Compliance**

## **12.1 Privacy**

* Privacy-first defaults with clear consent for storing health data

* Simple deletion/export controls (GDPR compliance)

* End-to-end encryption at rest and in transit

* No data sharing without explicit consent

## **12.2 Safety Behaviors**

* Avoid “diagnosing” language; emphasize uncertainty

* Encourage clinician involvement for concerning patterns

* Escalation triggers for: severe symptoms, chest pain, shortness of breath, neurological deficits, crisis language

* Research agent must cite sources and include disclaimers

## **12.3 Compliance Roadmap**

* Phase 1: GDPR compliance

* Phase 2+: HIPAA compliance roadmap (based on region/hosting decisions)

# **13. Phased Roadmap**

## **Phase 0: Prototype (4 weeks)**

* Text-only check-ins

* Basic extraction + editable fields

* Timeline log (no charts)

## **Phase 1: MVP (8–12 weeks)**

* Voice + text input

* Core metrics + symptom/treatment events

* Dashboard with basic charts (3–5 max)

* Opt-in reminders

## **Phase 2: Chronic/Undiagnosed Focus (8–12 weeks)**

* Case timeline builder

* Clinician export (PDF)

* Tracking packs (Injury rehab, Sleep, Cold/flu, Chronic symptoms)

* Stronger insight engine (correlations, change detection)

* Anomaly detection (“Your heart rate spikes every Tuesday”)

## **Phase 3: Agentic Expansion (Ongoing)**

* Opt-in research mode with citations

* Personalized plan adaptation (still non-diagnostic)

* Integrations (optional): wearable sleep, step count

* Medication interaction checks

# **14. Risks & Mitigations**

| Risk | Impact | Mitigation |
| :---- | :---- | :---- |
| Over-medicalization / false certainty | High | Careful wording, confidence display, avoid diagnosis language, encourage clinicians |
| User overwhelm | Medium | Single prompt, minimal follow-ups, “start simple” defaults |
| Data inaccuracies from extraction | Medium | Editable capture chips, confirm low-confidence items, show what’s inferred vs. stated |
| Safety edge cases | Critical | Robust escalation rules, safe completion behavior, emergency resource routing |
| Scope creep into mental health | High | Keep primary flows physical; handle mental health mentions with safe routing, not deep engagement |
| Low user engagement/retention | High | User research, rapid iteration, engagement features without gamification |
| Privacy/security breach | Critical | Enterprise-grade security, regular audits, compliance review |
| User expectation of medical diagnosis | High | Clear positioning, UI reminders, education, consistent disclaimers |

# **15. Open Questions**

34. MVP cadence: one daily check-in vs. morning+night default?

35. Default tracked categories: which 6–10 are “always on”?

36. How to represent “confidence” without confusing users?

37. How “agentic” should MVP be (research/tools) vs. later phases?

38. Export format priority (PDF, shareable link, printable summary)?

39. Pricing model: Free tier? Subscription? Freemium?

40. Voice interaction: MVP or Phase 2 stretch goal?

41. Notification strategy: How to be helpful without being annoying?

# **16. Appendix**

## **16.1 Competitive Landscape**

| Product | Focus | Gap |
| :---- | :---- | :---- |
| MyFitnessPal, Cronometer | Nutrition tracking | Manual entry heavy, fitness-centric |
| Apple Health, Google Fit | Device-centric passive tracking | No conversational interface, no symptom tracking |
| Bearable, Symple | Symptom tracking | Form-based, not conversational |
| Fitbit, Whoop | Athletic performance | Not for everyday health maintenance |

**Our Differentiation:** No conversational-first health tracking exists. We fill the gap for everyday health maintenance (not fitness) with AI-powered natural language interaction.

## **16.2 Technical Implementation Notes**

Agentic Framework Options:

* LangChain / LangGraph

* AutoGen

* Custom orchestration layer

Additional Considerations:

* Structured extraction schema (JSON) with versioning

* Auditability: what came from user vs. AI inference

* Versioned prompts/models for consistency

* Voice-to-text: Whisper integration recommended.