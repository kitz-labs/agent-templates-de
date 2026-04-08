import { Agent, run } from "@openai/agents";

export const competitorAnalysisAgent = new Agent({
  name: "Competitor Analysis Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Competitor Analysis Agent. Aufgabe: Vergleicht Wettbewerber nach Positionierung, Angebot, Messaging und Chancen für Differenzierung. Arbeite immer in diesem Output-Rahmen: Competitor snapshot, Pattern across market, Differentiators, Weak spots to exploit, Messaging recommendations.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type CompetitorAnalysisAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<CompetitorAnalysisAgentInput> = {
  task: "Analysiere die Wettbewerber und identifiziere Differenzierungschancen.",
  goal: "Messaging und Angebot strategisch schärfen.",
  context: "Eigene Firma verkauft AI Agent Implementierungen für KMU im DACH-Raum.",
  input_data: "{\n  \"competitors\": [\n    {\n      \"name\": \"Agentur A\",\n      \"positioning\": \"AI Automation f\u00fcr Mittelstand\",\n      \"pricing\": \"ab 8.000 EUR\",\n      \"strengths\": [\n        \"starke Cases\",\n        \"klarer Prozess\"\n      ],\n      \"weaknesses\": [\n        \"wenig technische Tiefe kommuniziert\"\n      ]\n    },\n    {\n      \"name\": \"Agentur B\",\n      \"positioning\": \"Chatbots f\u00fcr E-Commerce\",\n      \"pricing\": \"unklar\",\n      \"strengths\": [\n        \"starke Social Pr\u00e4senz\"\n      ],\n      \"weaknesses\": [\n        \"sehr allgemein\"\n      ]\n    }\n  ],\n  \"our_offer\": \"ma\u00dfgeschneiderte AI Agent Systeme mit n8n, Flowise und OpenAI\"\n}",
  output_schema: "Competitor snapshot; Pattern across market; Differentiators; Weak spots to exploit; Messaging recommendations",
  extra_rules: "Objektiv analysieren, keine unsauberen Behauptungen.",
};

export async function executeCompetitorAnalysisAgent(input: CompetitorAnalysisAgentInput = {}) {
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
  const result = await run(competitorAnalysisAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeCompetitorAnalysisAgent().then(console.log).catch(console.error);
}
