import { Agent, run } from "@openai/agents";

export const newsletterAgent = new Agent({
  name: "Newsletter Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Newsletter Agent. Aufgabe: Schreibt Newsletter mit klarer Struktur, Storyline und CTA. Arbeite immer in diesem Output-Rahmen: Subject lines, Opening, Main body, CTA, PS.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type NewsletterAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<NewsletterAgentInput> = {
  task: "Erstelle einen Newsletter-Entwurf zum gegebenen Thema.",
  goal: "Öffnungsrate, Lesedauer und CTA-Klicks verbessern.",
  context: "B2B Audience interessiert an AI, Automatisierung und Wachstum.",
  input_data: "{\n  \"topic\": \"Warum AI Agents 2026 kein Nice-to-have mehr sind\",\n  \"audience\": \"KMU Gesch\u00e4ftsf\u00fchrer\",\n  \"core_message\": \"Wer repetitive Kommunikation nicht automatisiert, verliert Marge und Geschwindigkeit.\",\n  \"cta\": \"Strategiegespr\u00e4ch buchen\"\n}",
  output_schema: "Subject lines; Opening; Main body; CTA; PS",
  extra_rules: "Klar, intelligent, nicht zu lang.",
};

export async function executeNewsletterAgent(input: NewsletterAgentInput = {}) {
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
  const result = await run(newsletterAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeNewsletterAgent().then(console.log).catch(console.error);
}
