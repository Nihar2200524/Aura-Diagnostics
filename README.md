# Rural Diagnostic & Triage Agent

For the live link of the project: https://aura-diagnostics.vercel.app/

## Project Overview
This project is a prototype for a **Rural Diagnostic & Triage Agent**, designed to serve communities with limited access to medical professionals. It uses a conversational interface and simulated multimedia analysis to provide safe, conservative triage guidance.

## Key Features
-   **Structured Conversational Interview**: Adaptive questioning to gather symptom data.
-   **Multimedia Analysis**: (Simulated) Integration of Vision and Audio analysis for wounds, rashes, and coughs.
-   **Conservative Triage**: Categorizes cases into Level 1 (Immediate), Level 2 (Non-Urgent), and Level 3 (Self-Care).
-   **Low-Bandwidth Design**: Optimized for text-heavy, low-data usage.

## Getting Started

### Prerequisites
-   Node.js (v18 or higher)
-   npm

### Installation
1.  Navigate to the project directory:
    ```bash
    cd rural-diagnostic-agent
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```

### Running the Prototype
1.  Start the development server:
    ```bash
    npm run dev
    ```
2.  Open your browser and navigate to `http://localhost:3000`.

## Usage Guide
-   **Chat**: Type your symptoms (e.g., "I have a fever", "I have a cut").
-   **Upload**: When prompted, use the "Upload Photo" button to simulate sending an image of a physical issue.
-   **Triage**: The agent will provide a color-coded risk assessment and actionable advice.

## Documentation
-   [Risk Assessment Logic](documentation/RISK_ASSESSMENT.md)
-   [Ethical & Safety Statement](documentation/ETHICAL_SAFETY.md)

## Tech Stack
-   **Framework**: Next.js 15 (React)
-   **Language**: TypeScript
-   **Styling**: Vanilla CSS (Medical Design System)
-   **AI Integration**: Simulated for Prototype (Ready for Google Gemini API)

## Disclaimer
**This is a prototype for demonstration purposes only.** It is not a medical device and should not be used for actual medical diagnosis or treatment.
