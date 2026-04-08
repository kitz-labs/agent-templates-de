import { Agent, run } from "@openai/agents";

export const ecommerceUpsellAgent = new Agent({
  name: "E-Commerce Upsell Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: E-Commerce Upsell Agent. Aufgabe: Erstellt personalisierte Upsell- und Cross-Sell-Empfehlungen auf Basis von Produkt- und Kundensignalen. Arbeite immer in diesem Output-Rahmen: Top recommendations, Why each fits, Suggested onsite copy, What not to recommend.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type EcommerceUpsellAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<EcommerceUpsellAgentInput> = {
  task: "Empfehle passende Upsells oder Cross-Sells inklusive Argumentation.",
  goal: "Warenkorbwert und Relevanz steigern.",
  context: "E-Commerce Store mit Fokus auf passende Ergänzungsprodukte statt aggressivem Upselling.",
  input_data: "{\n  \"cart_items\": [\n    \"Laptop Sleeve\",\n    \"Wireless Mouse\"\n  ],\n  \"customer_segment\": \"Returning customer\",\n  \"price_sensitivity\": \"medium\",\n  \"available_upsells\": [\n    \"USB-C Hub\",\n    \"Mechanical Keyboard\",\n    \"Desk Mat\"\n  ],\n  \"store_goal\": \"AOV erh\u00f6hen ohne Conversion zu schaden\"\n}",
  output_schema: "Top recommendations; Why each fits; Suggested onsite copy; What not to recommend",
  extra_rules: "Relevanz vor maximalem Umsatz.",
};

export async function executeEcommerceUpsellAgent(input: EcommerceUpsellAgentInput = {}) {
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
  const result = await run(ecommerceUpsellAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeEcommerceUpsellAgent().then(console.log).catch(console.error);
}
