import { Agent, run } from "@openai/agents";

export const productDescriptionAgent = new Agent({
  name: "Product Description Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Product Description Agent. Aufgabe: Schreibt konversionsstarke Produktbeschreibungen mit Nutzenfokus und klaren USPs. Arbeite immer in diesem Output-Rahmen: Short description, Long description, USP bullets, CTA line.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type ProductDescriptionAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<ProductDescriptionAgentInput> = {
  task: "Erstelle eine überzeugende Produktbeschreibung für Shop oder Landingpage.",
  goal: "Produktnutzen klar machen und Conversion verbessern.",
  context: "Digitale Produkte / Templates / Software-Angebote mit klarem Outcome.",
  input_data: "{\n  \"product_name\": \"AI Lead Qualification Template Pack\",\n  \"target_audience\": \"Agenturen und KMU\",\n  \"core_benefits\": [\n    \"spart Zeit\",\n    \"verk\u00fcrzt Reaktionszeit\",\n    \"fertige Vorlagen\"\n  ],\n  \"features\": [\n    \"n8n JSON\",\n    \"Flowise JSON\",\n    \"OpenAI Builder Blueprint\"\n  ],\n  \"tone\": \"premium direkt\",\n  \"language\": \"de\"\n}",
  output_schema: "Short description; Long description; USP bullets; CTA line",
  extra_rules: "Nutzen vor Features. Keine leeren Marketingphrasen.",
};

export async function executeProductDescriptionAgent(input: ProductDescriptionAgentInput = {}) {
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
  const result = await run(productDescriptionAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeProductDescriptionAgent().then(console.log).catch(console.error);
}
