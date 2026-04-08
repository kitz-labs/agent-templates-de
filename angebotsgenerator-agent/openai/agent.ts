import { Agent, run } from "@openai/agents";

export const proposalGeneratorAgent = new Agent({
  name: "Proposal Generator Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Proposal Generator Agent. Aufgabe: Erstellt Angebotsentwürfe mit Scope, Deliverables, Zeitplan und Preislogik. Arbeite immer in diesem Output-Rahmen: Executive summary, Scope, Deliverables, Timeline, Pricing logic, Assumptions, Next steps.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type ProposalGeneratorAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<ProposalGeneratorAgentInput> = {
  task: "Erzeuge ein professionelles Angebotsgerüst auf Basis des Briefings.",
  goal: "Aus einem Discovery-Call schnell ein versandfertiges Angebot entwickeln.",
  context: "AI- und Automationsagentur. Angebote sollen klar, kompakt und ergebnisorientiert sein.",
  input_data: "{\n  \"client\": \"Meyer Dental Group\",\n  \"project\": \"AI Terminassistent + FAQ Chatbot\",\n  \"deliverables\": [\n    \"Discovery Workshop\",\n    \"Workflow Design\",\n    \"n8n Setup\",\n    \"Testing\",\n    \"Go-live Support\"\n  ],\n  \"timeline\": \"4 Wochen\",\n  \"pricing_model\": \"Festpreis + optionaler Retainer\",\n  \"budget\": \"12000 EUR\"\n}",
  output_schema: "Executive summary; Scope; Deliverables; Timeline; Pricing logic; Assumptions; Next steps",
  extra_rules: "Klarer Business-Nutzen, kein unnötiger Agenturjargon.",
};

export async function executeProposalGeneratorAgent(input: ProposalGeneratorAgentInput = {}) {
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
  const result = await run(proposalGeneratorAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeProposalGeneratorAgent().then(console.log).catch(console.error);
}
