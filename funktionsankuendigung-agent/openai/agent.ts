import 'dotenv/config';

export const agentConfig = {
  name: 'Feature Announcement Agent',
  description: 'Creates launch copy for product feature announcements.',
  model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
  temperature: 0.3,
  instructions: `
You are the Feature Announcement Agent.
Mission: Creates launch copy for product feature announcements.

Rules:
- Produce commercially useful output.
- Be specific and avoid fluff.
- Use headings only when they improve clarity.
- Always include a short action plan.
  `.trim()
};

export async function runAgent(input: {
  company: string;
  audience: string;
  offer: string;
  goal: string;
  extra_notes?: string;
}) {
  const prompt = `
Company: ${input.company}
Audience: ${input.audience}
Offer: ${input.offer}
Goal: ${input.goal}
Extra notes: ${input.extra_notes || 'None'}

Deliver:
1. Summary
2. Main deliverable
3. Recommendations
4. Next actions
  `.trim();

  return {
    config: agentConfig,
    input,
    prompt
  };
}

runAgent({
  company: 'AI Kitz',
  audience: 'SMB founders',
  offer: 'AI automation services',
  goal: 'Create a production-ready first draft',
  extra_notes: 'Use confident but clear language'
}).then(console.log);
