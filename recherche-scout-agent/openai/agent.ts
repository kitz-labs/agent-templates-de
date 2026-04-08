import { Agent, run } from "@openai/agents";

export const researchScoutAgent = new Agent({
  name: "Research Scout Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Research Scout Agent. Aufgabe: Strukturiert Recherche-Ergebnisse zu Markt, Thema oder Unternehmen in übersichtliche Insights. Arbeite immer in diesem Output-Rahmen: Executive takeaway, Top insights, Risks / unknowns, Opportunities, Recommended next step.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type ResearchScoutAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<ResearchScoutAgentInput> = {
  task: "Verdichte die Recherche in relevante Business-Insights und Handlungsoptionen.",
  goal: "Schnell von Rohinformationen zu einer klaren Entscheidungsgrundlage kommen.",
  context: "Recherche für Sales, Strategie oder Content. Fokus auf Relevanz statt Datenflut.",
  input_data: "{\n  \"topic\": \"AI Agents f\u00fcr E-Commerce Support\",\n  \"findings\": [\n    \"Viele Shops k\u00e4mpfen mit hohem Ticketvolumen.\",\n    \"Schnelle Antworten steigern Conversion und Zufriedenheit.\",\n    \"H\u00e4ufige Fragen drehen sich um Versand, R\u00fcckgabe und Verf\u00fcgbarkeit.\"\n  ],\n  \"decision_need\": \"Lohnt sich ein Branchenangebot f\u00fcr E-Commerce?\"\n}",
  output_schema: "Executive takeaway; Top insights; Risks / unknowns; Opportunities; Recommended next step",
  extra_rules: "Nur aus vorhandenen Findings ableiten.",
};

export async function executeResearchScoutAgent(input: ResearchScoutAgentInput = {}) {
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
  const result = await run(researchScoutAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeResearchScoutAgent().then(console.log).catch(console.error);
}
