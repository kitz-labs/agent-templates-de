import { Agent, run } from "@openai/agents";

export const quoteRequestAgent = new Agent({
  name: "Quote Request Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Quote Request Agent. Aufgabe: Wandelt Kundenanfragen in strukturierte Angebotsanfragen für interne Teams um. Arbeite immer in diesem Output-Rahmen: Structured request summary, Known facts, Open questions, Assumed scope, Internal next action.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type QuoteRequestAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<QuoteRequestAgentInput> = {
  task: "Strukturiere die Anfrage so, dass Vertrieb oder Delivery sofort ein Angebot kalkulieren kann.",
  goal: "Aus unscharfen Kundenanfragen eine verwertbare Quote-Anfrage machen.",
  context: "Agentur oder Dienstleister mit individuellem Angebotsprozess.",
  input_data: "{\n  \"client\": \"Delta Services\",\n  \"request\": \"Wir m\u00f6chten einen AI Agent f\u00fcr Support und Terminvereinbarung. Bitte schickt uns ein Angebot.\",\n  \"known_details\": [\n    \"ca. 500 Supportanfragen pro Monat\",\n    \"CRM vorhanden\",\n    \"Teams in DE und AT\"\n  ],\n  \"unknowns\": [\n    \"genaue Systeme\",\n    \"Projektbudget\",\n    \"Go-live Termin\"\n  ]\n}",
  output_schema: "Structured request summary; Known facts; Open questions; Assumed scope; Internal next action",
  extra_rules: "Offene Punkte klar trennen von bestätigten Fakten.",
};

export async function executeQuoteRequestAgent(input: QuoteRequestAgentInput = {}) {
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
  const result = await run(quoteRequestAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeQuoteRequestAgent().then(console.log).catch(console.error);
}
