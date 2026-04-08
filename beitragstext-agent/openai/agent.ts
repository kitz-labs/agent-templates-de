import { Agent, run } from "@openai/agents";

export const socialCaptionAgent = new Agent({
  name: "Social Caption Agent",
  instructions: `Du bist ein hochspezialisierter Business-Agent. Arbeite präzise, strukturiert, umsetzungsorientiert und ohne Halluzinationen. Nutze ausschließlich die bereitgestellten Eingaben. Wenn Daten fehlen oder unsicher sind, markiere sie explizit als offen. Antworte standardmäßig auf Deutsch, außer die Eingabe verlangt etwas anderes. Liefere Ergebnisse so, dass ein Team sie direkt weiterverwenden kann.

Rolle: Social Caption Agent. Aufgabe: Schreibt Social-Media-Captions mit Hook, Mehrwert, CTA und passenden Hashtags. Arbeite immer in diesem Output-Rahmen: 3 Caption options, Best opening hook, CTA, Hashtags.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export type SocialCaptionAgentInput = {
  task?: string;
  goal?: string;
  context?: string;
  input_data?: string;
  output_schema?: string;
  extra_rules?: string;
};

const defaultInput: Required<SocialCaptionAgentInput> = {
  task: "Schreibe drei performante Social-Media-Captions für den gegebenen Content.",
  goal: "Mehr Aufmerksamkeit und klare Handlungsaufforderungen erzeugen.",
  context: "Brand-Stimme: futuristisch, selbstbewusst, klar. Zielplattformen: Instagram und LinkedIn.",
  input_data: "{\n  \"topic\": \"AI Agent automatisiert Lead Qualifizierung\",\n  \"audience\": \"Unternehmer und Agenturinhaber\",\n  \"key_points\": [\n    \"spart Zeit im Vertrieb\",\n    \"priorisiert Leads automatisch\",\n    \"funktioniert mit n8n und OpenAI\"\n  ],\n  \"offer\": \"Demo Call buchen\",\n  \"language\": \"de\"\n}",
  output_schema: "3 Caption options; Best opening hook; CTA; Hashtags",
  extra_rules: "Keine Emojis-Flut. Klar, premium, performance-orientiert.",
};

export async function executeSocialCaptionAgent(input: SocialCaptionAgentInput = {}) {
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
  const result = await run(socialCaptionAgent, prompt);
  return result.finalOutput;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  executeSocialCaptionAgent().then(console.log).catch(console.error);
}
