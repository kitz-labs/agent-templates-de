import { Agent, run } from "@openai/agents";

export const sopWriterAgent = new Agent({
  name: "SOP Writer Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: SOP Writer Agent. Aufgabe: Erstellt Standard Operating Procedures mit klaren Schritten, Rollen und Qualitätschecks. Arbeite immer in diesem Output-Rahmen: Purpose, When to use, Roles, Step-by-step procedure, QA checklist, Common mistakes.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type SopWriterAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<SopWriterAgentInput> = {
  task: "Erstelle eine SOP aus dem beschriebenen Prozess.",
  goal: "Wiederholbare, saubere Ausführung im Team sichern.",
  context: "Operations, Marketing und Delivery Prozesse in einer Agentur.",
  input_data: "{\n  \"process_name\": \"Neuen Kunden in Slack und CRM anlegen\",\n  \"current_process_notes\": [\n    \"Vertrag unterschrieben\",\n    \"Kunde in CRM anlegen\",\n    \"Slack Channel erstellen\",\n    \"Kickoff Termin senden\"\n  ],\n  \"intended_audience\": \"Operations Team\"\n}",
  output_schema: "Purpose; When to use; Roles; Step-by-step procedure; QA checklist; Common mistakes",
  extra_rules: "Praktisch, eindeutig, teamtauglich.",
};

export async function executeSopWriterAgent(input: SopWriterAgentInput = {}) {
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
  const result = await run(sopWriterAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeSopWriterAgent().then(console.log).catch(console.error);
}
