# Risk Assessment Logic & Triage Algorithms

The Rural Diagnostic & Triage Agent uses a conservative, rule-based approach to categorize patient symptoms into three triage levels. This logic is designed to prioritize safety and over-estimate risk in ambiguous situations.

## Triage Levels

### Level 1: Immediate Danger (Red)
**Definition:** Life-threatening conditions requiring immediate emergency care.
**Action:** Advise immediate transport to the nearest facility. Provide stabilization instructions if applicable.
**Triggers (Examples):**
- Chest pain or pressure.
- Difficulty breathing (severe).
- Uncontrolled bleeding.
- Loss of consciousness.
- Severe head trauma.
- High fever (>40°C) with confusion.

### Level 2: Non-Urgent Care Needed (Yellow)
**Definition:** Conditions that require professional medical attention but are not immediately life-threatening.
**Action:** Recommend seeing a professional within 24-48 hours. Provide home care instructions.
**Triggers (Examples):**
- Persistent high fever (>38.5°C for >3 days).
- Signs of localized infection (redness, swelling, pus) without systemic symptoms.
- Deep cuts requiring stitches but not spurting blood.
- Persistent cough with phlegm.
- Dehydration signs (moderate).

### Level 3: Self-Care / Watchful Waiting (Green)
**Definition:** Minor ailments that can be managed at home with monitoring.
**Action:** Provide conservative advice, OTC medication instructions, and "red flag" warnings.
**Triggers (Examples):**
- Mild fever (<38.5°C) for <2 days.
- Common cold symptoms (runny nose, mild cough).
- Minor scrapes and bruises.
- Mild headache (responsive to OTC meds).

## Algorithm Flow

1.  **Chief Complaint Intake**: User inputs main symptom.
2.  **Red Flag Screening**: Agent checks for Level 1 keywords (e.g., "chest pain", "can't breathe").
    -   *If Match*: Trigger Level 1 Alert immediately.
3.  **Structured Interview**: Agent asks clarifying questions (Duration, Severity, Associated Symptoms).
4.  **Multimedia Analysis (Optional)**:
    -   *Image*: Analyzed for visual signs of infection, depth, or severity.
    -   *Audio*: Analyzed for respiratory distress markers.
5.  **Risk Scoring**:
    -   Symptoms are weighted.
    -   Cumulative score determines level.
    -   *Override*: Any single "Red Flag" forces Level 1. Any "Yellow Flag" forces at least Level 2.
6.  **Output Generation**: Triage Level + Actionable Advice + Disclaimer.

## Conservative Bias
The algorithm is tuned to "fail safe". If the user's input is ambiguous or the confidence of the analysis is low, the system defaults to the higher risk category (e.g., upgrading Level 3 to Level 2).
