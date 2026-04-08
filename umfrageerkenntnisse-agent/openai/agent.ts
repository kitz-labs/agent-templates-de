import { Agent, run } from "@openai/agents";

export const surveyInsightsAgent = new Agent({
  name: "Survey Insights Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Survey Insights Agent. Aufgabe: Fasst Umfrageergebnisse in Muster, Spannungen und nächste Schritte zusammen. Arbeite immer in diesem Output-Rahmen: Top themes, Positive signals, Pain points, Recommended actions, Quote highlights.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type SurveyInsightsAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<SurveyInsightsAgentInput> = {
  task: "Analysiere die Umfrage und leite die wichtigsten Insights ab.",
  goal: "Schnelle Entscheidungshilfe aus Feedback gewinnen.",
  context: "Kunden- oder Team-Feedback mit Fokus auf Trends und Maßnahmen.",
  input_data: "{\n  \"survey_topic\": \"Onboarding Zufriedenheit\",\n  \"responses\": [\n    \"Setup war schnell, aber Dokumentation fehlte.\",\n    \"Kickoff war super strukturiert.\",\n    \"Mehr Klarheit zu Deadlines w\u00e4re hilfreich.\",\n    \"Technische Einrichtung war einfacher als erwartet.\"\n  ],\n  \"sample_size\": 42\n}",
  output_schema: "Top themes; Positive signals; Pain points; Recommended actions; Quote highlights",
  extra_rules: "Nicht überinterpretieren. Sample Size beachten.",
};

export async function executeSurveyInsightsAgent(input: SurveyInsightsAgentInput = {}) {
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
  const result = await run(surveyInsightsAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeSurveyInsightsAgent().then(console.log).catch(console.error);
}
