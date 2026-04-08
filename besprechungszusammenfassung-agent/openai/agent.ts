import { Agent, run } from "@openai/agents";

export const meetingSummaryAgent = new Agent({
  name: "Meeting Summary Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Meeting Summary Agent. Aufgabe: Verdichtet Meetings in Entscheidungen, To-dos, Risiken und Follow-up-Mails. Arbeite immer in diesem Output-Rahmen: Summary, Key decisions, Action items, Owners, Deadlines, Risks, Follow-up email.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type MeetingSummaryAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<MeetingSummaryAgentInput> = {
  task: "Fasse das Meeting kompakt zusammen und extrahiere Entscheidungen sowie Aufgaben.",
  goal: "Sofort nutzbare Meeting-Dokumentation liefern.",
  context: "Interne oder Kunden-Meetings. Fokus auf Entscheidungen, Verantwortliche und Deadlines.",
  input_data: "{\n  \"meeting_title\": \"Weekly AI Delivery Sync\",\n  \"participants\": [\n    \"Markus\",\n    \"Sarah\",\n    \"Jonas\"\n  ],\n  \"transcript_excerpt\": \"Markus: Der Lead Agent soll am Montag live gehen. Sarah testet heute den CRM Sync. Jonas braucht noch Zugriff auf die Produktionsumgebung. Risiko ist die API Rate Limit Konfiguration. Entscheidung: Go-live nur wenn Testquote >95%.\",\n  \"meeting_date\": \"2026-03-27\"\n}",
  output_schema: "Summary; Key decisions; Action items; Owners; Deadlines; Risks; Follow-up email",
  extra_rules: "Keine Details verlieren, aber kompakt bleiben.",
};

export async function executeMeetingSummaryAgent(input: MeetingSummaryAgentInput = {}) {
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
  const result = await run(meetingSummaryAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeMeetingSummaryAgent().then(console.log).catch(console.error);
}
