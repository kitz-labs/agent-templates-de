import { Agent, run } from "@openai/agents";

export const contentBriefAgent = new Agent({
  name: "Content Brief Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Content Brief Agent. Aufgabe: Erstellt SEO- und conversion-orientierte Content-Briefs für Blogartikel oder Landingpages. Arbeite immer in diesem Output-Rahmen: Article angle, Target audience, Search intent, Proposed H1/H2, Questions to answer, Internal link ideas, CTA strategy.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type ContentBriefAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<ContentBriefAgentInput> = {
  task: "Erstelle einen vollständigen Content-Brief für einen Autor oder Copywriter.",
  goal: "Redaktion und SEO mit einem klaren Briefing versorgen.",
  context: "Zielgruppe: Geschäftsführer von KMU im DACH-Raum. Thema: AI Automatisierung. Tone of voice: kompetent, klar, modern.",
  input_data: "{\n  \"primary_keyword\": \"KI Agenten im Kundenservice\",\n  \"secondary_keywords\": [\n    \"AI Support Automation\",\n    \"Kundenservice automatisieren\",\n    \"n8n AI Agent\"\n  ],\n  \"search_intent\": \"commercial informational\",\n  \"target_length_words\": 1800,\n  \"target_country\": \"DE/AT/CH\",\n  \"cta\": \"Kostenloses Strategiegespr\u00e4ch buchen\"\n}",
  output_schema: "Article angle; Target audience; Search intent; Proposed H1/H2; Questions to answer; Internal link ideas; CTA strategy",
  extra_rules: "Kein Keyword-Stuffing. Fokus auf Praxisbezug und Conversion.",
};

export async function executeContentBriefAgent(input: ContentBriefAgentInput = {}) {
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
  const result = await run(contentBriefAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeContentBriefAgent().then(console.log).catch(console.error);
}
