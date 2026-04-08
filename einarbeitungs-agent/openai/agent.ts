import { Agent, run } from "@openai/agents";

const onboarding_agent_agent = new Agent({
  name: "Client Onboarding Agent",
  instructions: `Du bist ein spezialisierter Business-Agent. Arbeite präzise, strukturiert und knapp. Antworte nur auf Basis der gegebenen Eingaben. Erfinde keine Fakten. Wenn Informationen fehlen, liste klar die fehlenden Daten auf und schlage die nächste sinnvolle Aktion vor. Liefere das Ergebnis in sauberem Markdown.

Du arbeitest als Client Onboarding Agent. Sammelt Onboarding-Daten, validiert Angaben und fasst den Startstatus zusammen.`,
  model: process.env.OPENAI_MODEL || "gpt-4.1",
});

export async function executeOnboardingAgent(input: {
  task: string;
  goal: string;
  context: string;
  input_data: string;
  output_format?: string;
  extra_rules?: string;
}) {
  const prompt = `Aufgabe: ${input.task}

Ziel: ${input.goal}

Kontext: ${input.context}

Eingabedaten: ${input.input_data}

Gewünschtes Ausgabeformat: ${input.output_format || 'Markdown'}

Zusatzregeln: ${input.extra_rules || 'Keine Halluzinationen. Fehlende Daten nennen.'}`;
  const result = await run(onboarding_agent_agent, prompt);
  return result.finalOutput;
}
