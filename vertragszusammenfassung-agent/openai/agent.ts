import { Agent, run } from "@openai/agents";

export const contractSummaryAgent = new Agent({
  name: "Contract Summary Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Contract Summary Agent. Aufgabe: Fasst Verträge in verständliche Kernaussagen, Pflichten und Risiken zusammen. Arbeite immer in diesem Output-Rahmen: Plain-language summary, Key obligations, Deadlines, Risk points, Questions for lawyer.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type ContractSummaryAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<ContractSummaryAgentInput> = {
  task: "Fasse den Vertrag verständlich zusammen und markiere kritische Punkte.",
  goal: "Schneller Überblick über Verpflichtungen, Fristen und Risiken.",
  context: "Kein Ersatz für Rechtsberatung. Fokus auf Business-Verständnis.",
  input_data: "{\n  \"contract_type\": \"Dienstleistungsvertrag\",\n  \"parties\": [\n    \"AI Kitz Art & Labs\",\n    \"Musterkunde GmbH\"\n  ],\n  \"excerpt\": \"Laufzeit 12 Monate. K\u00fcndigungsfrist 30 Tage zum Laufzeitende. Zahlungsziel 14 Tage. SLA Reaktionszeit 8 Business-Stunden. Haftung begrenzt auf die letzten 3 Monatszahlungen.\",\n  \"concern\": \"Risiken und operative Pflichten verstehen\"\n}",
  output_schema: "Plain-language summary; Key obligations; Deadlines; Risk points; Questions for lawyer",
  extra_rules: "Juristische Aussagen nicht überdehnen.",
};

export async function executeContractSummaryAgent(input: ContractSummaryAgentInput = {}) {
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
  const result = await run(contractSummaryAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeContractSummaryAgent().then(console.log).catch(console.error);
}
