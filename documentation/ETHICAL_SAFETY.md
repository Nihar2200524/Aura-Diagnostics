# Ethical & Safety Statement

## Mission
The Rural Diagnostic & Triage Agent aims to bridge the healthcare gap in underserved communities by providing accessible, AI-powered triage guidance. However, user safety and ethical deployment are paramount.

## Guardrails & Safety Measures

1.  **Not a Diagnostic Tool**:
    -   The agent explicitly states it is **not** a doctor and does **not** provide formal medical diagnoses.
    -   All outputs are framed as "Triage Guidance" or "Risk Assessment," not "Diagnosis."

2.  **Mandatory Disclaimers**:
    -   Every interaction begins and ends with a clear disclaimer regarding the limitations of the AI.
    -   Users must acknowledge that this is an automated system.

3.  **Conservative Risk Scoring**:
    -   The algorithms are intentionally biased towards over-estimating risk. It is safer to send a healthy person to the doctor than to tell a sick person to stay home.
    -   "When in doubt, refer out."

4.  **Data Privacy**:
    -   No Personally Identifiable Information (PII) is stored permanently in the prototype.
    -   Images and audio are processed ephemerally and not used for training without explicit, informed consent (future state).
    -   Compliance with local health data regulations (e.g., HIPAA, GDPR) is a core requirement for production.

5.  **Bias Mitigation**:
    -   The AI models used (Vision, Language) must be evaluated for bias across different skin tones, accents, and dialects to ensure equitable care for rural populations.
    -   Continuous monitoring and auditing of triage outcomes will be implemented.

6.  **Human-in-the-Loop (Future State)**:
    -   For Level 2 and borderline cases, the system is designed to facilitate hand-off to a remote human clinician via telemedicine if bandwidth allows.

## Emergency Protocol
If the agent detects keywords associated with immediate life threats (e.g., "suicide", "heart attack", "stroke"), it immediately bypasses the interview flow and displays emergency contact numbers and simple stabilization instructions.
