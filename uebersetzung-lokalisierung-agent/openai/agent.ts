import { Agent, run } from "@openai/agents";

export const translationLocalizationAgent = new Agent({
  name: "Translation & Localization Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Translation & Localization Agent. Aufgabe: Übersetzt Inhalte idiomatisch und passt sie an DACH-Zielgruppen an. Arbeite immer in diesem Output-Rahmen: Localized translation, Alternative phrasing, Notes on tone / region.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type TranslationLocalizationAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<TranslationLocalizationAgentInput> = {
  task: "Übersetze und lokalisiere den Text für die Zielregion.",
  goal: "Natürlich klingende Kommunikation statt wortwörtlicher Übersetzung.",
  context: "B2B Marketing und Vertrieb. Zielmarkt: DACH.",
  input_data: "{\n  \"source_language\": \"en\",\n  \"target_language\": \"de\",\n  \"target_region\": \"DACH\",\n  \"text\": \"Book a strategy call and discover how AI agents can qualify leads, answer support questions and automate repetitive workflows.\"\n}",
  output_schema: "Localized translation; Alternative phrasing; Notes on tone / region",
  extra_rules: "Natürliches Deutsch, nicht zu amerikanisch.",
};

export async function executeTranslationLocalizationAgent(input: TranslationLocalizationAgentInput = {}) {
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
  const result = await run(translationLocalizationAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeTranslationLocalizationAgent().then(console.log).catch(console.error);
}
