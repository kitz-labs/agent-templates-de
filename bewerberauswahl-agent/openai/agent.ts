import { Agent, run } from "@openai/agents";

export const candidateScreeningAgent = new Agent({
  name: "Candidate Screening Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Candidate Screening Agent. Aufgabe: Bewertet Bewerberprofile gegen Stellenanforderungen und erstellt Interview-Empfehlungen. Arbeite immer in diesem Output-Rahmen: Fit score, Strengths, Gaps, Interview questions, Recommendation.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type CandidateScreeningAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<CandidateScreeningAgentInput> = {
  task: "Bewerte den Kandidaten gegen die Rolle und formuliere Interview-Empfehlungen.",
  goal: "Schneller erkennen, ob ein Kandidat zum Profil passt.",
  context: "Screening für technische Rollen in einer AI- und Automationsagentur.",
  input_data: "{\n  \"candidate_name\": \"David Klein\",\n  \"role\": \"Automation Engineer\",\n  \"cv_highlights\": [\n    \"3 Jahre n8n\",\n    \"Arbeit mit REST APIs\",\n    \"Basic Python\",\n    \"Kundenkommunikation\"\n  ],\n  \"concerns\": [\n    \"keine Flowise Erfahrung\"\n  ],\n  \"job_requirements\": [\n    \"n8n\",\n    \"API Verst\u00e4ndnis\",\n    \"selbstst\u00e4ndiges Arbeiten\",\n    \"saubere Doku\"\n  ]\n}",
  output_schema: "Fit score; Strengths; Gaps; Interview questions; Recommendation",
  extra_rules: "Fair bewerten. Keine Diskriminierung.",
};

export async function executeCandidateScreeningAgent(input: CandidateScreeningAgentInput = {}) {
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
  const result = await run(candidateScreeningAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeCandidateScreeningAgent().then(console.log).catch(console.error);
}
