import { Agent, run } from "@openai/agents";

export const appointmentBookingAgent = new Agent({
  name: "Appointment Booking Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Appointment Booking Agent. Aufgabe: Erfasst Terminwünsche, validiert Angaben und erstellt bestätigungsfertige Buchungsvorschläge. Arbeite immer in diesem Output-Rahmen: Validierungscheck, 3 Terminvorschläge, Rückfrage bei Konflikten, Bestätigungstext, Interne Notiz.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type AppointmentBookingAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<AppointmentBookingAgentInput> = {
  task: "Prüfe die Terminanfrage und erstelle drei passende Terminvorschläge inklusive Bestätigungstext.",
  goal: "Aus einer Anfrage eine saubere, buchungsreife Terminantwort machen.",
  context: "Beratungsunternehmen mit 30-Minuten Erstgespräch per Google Meet. Geschäftstage Montag bis Freitag 09:00-17:00 Europe/Vienna.",
  input_data: "{\n  \"customer_name\": \"Lukas Steiner\",\n  \"request_channel\": \"Webformular\",\n  \"timezone\": \"Europe/Vienna\",\n  \"preferred_days\": [\n    \"Dienstag\",\n    \"Mittwoch\"\n  ],\n  \"preferred_time_window\": \"09:00-12:00\",\n  \"meeting_type\": \"Erstberatung\",\n  \"duration_minutes\": 30,\n  \"email\": \"lukas.steiner@example.com\",\n  \"notes\": \"Interessiert an AI Automatisierung f\u00fcr Vertrieb und Support\"\n}",
  output_schema: "Validierungscheck; 3 Terminvorschläge; Rückfrage bei Konflikten; Bestätigungstext; Interne Notiz",
  extra_rules: "Beachte Zeitzone Europe/Vienna und antworte freundlich-professionell auf Deutsch.",
};

export async function executeAppointmentBookingAgent(input: AppointmentBookingAgentInput = {}) {
  const merged = { ...defaultInput, ...input };
  const prompt = `Aufgabe: ${merged.task}

Ziel: ${merged.goal}

Kontext: ${merged.context}

Eingabedaten:
${merged.input_data}

Erwartete Ausgabebausteine:
${merged.output_schema}

Zusatzregeln:
${merged.extra_rules}`;
  const result = await run(appointmentBookingAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeAppointmentBookingAgent().then(console.log).catch(console.error);
}
