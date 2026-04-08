import { Agent, run } from "@openai/agents";

export const reviewResponseAgent = new Agent({
  name: "Review Response Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Review Response Agent. Aufgabe: Antwortet professionell auf positive oder negative Bewertungen. Arbeite immer in diesem Output-Rahmen: Public response, Tone rationale, Internal improvement note.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type ReviewResponseAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<ReviewResponseAgentInput> = {
  task: "Verfasse eine passende Antwort auf die Kundenbewertung.",
  goal: "Markenimage stärken und Beschwerden konstruktiv auffangen.",
  context: "Dienstleistungsunternehmen. Antworten sollen menschlich, empathisch und professionell wirken.",
  input_data: "{\n  \"platform\": \"Google Reviews\",\n  \"rating\": 2,\n  \"review_text\": \"Die Beratung war gut, aber die Umsetzung hat l\u00e4nger gedauert als versprochen und wir mussten oft nachfragen.\",\n  \"brand_name\": \"AI Kitz Art & Labs\"\n}",
  output_schema: "Public response; Tone rationale; Internal improvement note",
  extra_rules: "Defensivität vermeiden. Verantwortung zeigen, ohne falsche Zusagen.",
};

export async function executeReviewResponseAgent(input: ReviewResponseAgentInput = {}) {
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
  const result = await run(reviewResponseAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeReviewResponseAgent().then(console.log).catch(console.error);
}
