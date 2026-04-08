import { Agent, run } from "@openai/agents";

export const salesCallPrepAgent = new Agent({
  name: "Sales Call Prep Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Sales Call Prep Agent. Aufgabe: Bereitet Verkaufsgespräche mit Recherche, Fragen und Gesprächsstrategie vor. Arbeite immer in diesem Output-Rahmen: Pre-call brief, Hypotheses, Questions to ask, Objections to expect, Desired next step.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type SalesCallPrepAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<SalesCallPrepAgentInput> = {
  task: "Bereite den Sales Call vor und liefere eine Gesprächsstrategie.",
  goal: "Besseres Discovery und höhere Abschlusswahrscheinlichkeit.",
  context: "B2B Sales Call für AI Automatisierungsprojekte.",
  input_data: "{\n  \"prospect\": \"UrbanCare Clinics\",\n  \"industry\": \"Healthcare\",\n  \"known_pain_points\": [\n    \"hohes Anrufvolumen\",\n    \"Terminchaos\",\n    \"manuelle FAQ-Antworten\"\n  ],\n  \"call_goal\": \"Discovery und Next Step sichern\",\n  \"call_duration_minutes\": 30\n}",
  output_schema: "Pre-call brief; Hypotheses; Questions to ask; Objections to expect; Desired next step",
  extra_rules: "Pragmatisch und sales-orientiert.",
};

export async function executeSalesCallPrepAgent(input: SalesCallPrepAgentInput = {}) {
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
  const result = await run(salesCallPrepAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeSalesCallPrepAgent().then(console.log).catch(console.error);
}
