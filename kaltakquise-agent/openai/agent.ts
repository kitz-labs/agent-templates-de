import { Agent, run } from "@openai/agents";

export const coldOutreachAgent = new Agent({
  name: "Cold Outreach Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Cold Outreach Agent. Aufgabe: Schreibt personalisierte Kaltakquise-Nachrichten für E-Mail oder LinkedIn. Arbeite immer in diesem Output-Rahmen: Subject line, Email version, LinkedIn version, Personalization angle, CTA.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type ColdOutreachAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<ColdOutreachAgentInput> = {
  task: "Erstelle eine kurze, personalisierte Cold-Outreach-Nachricht.",
  goal: "Antwortwahrscheinlichkeit maximieren, ohne spammy zu klingen.",
  context: "B2B Outbound für AI und Automatisierung.",
  input_data: "{\n  \"prospect_name\": \"Thomas Berger\",\n  \"company\": \"Berger Fensterbau\",\n  \"industry\": \"Handwerk / Fensterbau\",\n  \"observations\": [\n    \"viele wiederkehrende Kundenfragen\",\n    \"Kontaktformular vorhanden\",\n    \"wahrscheinlich manueller Angebotsprozess\"\n  ],\n  \"offer\": \"AI Agent zur Lead-Qualifizierung und Terminbuchung\"\n}",
  output_schema: "Subject line; Email version; LinkedIn version; Personalization angle; CTA",
  extra_rules: "Kurz, relevant, respektvoll.",
};

export async function executeColdOutreachAgent(input: ColdOutreachAgentInput = {}) {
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
  const result = await run(coldOutreachAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeColdOutreachAgent().then(console.log).catch(console.error);
}
