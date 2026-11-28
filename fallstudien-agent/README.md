# Case Study Agent

## What this agent does
Turns project notes into polished customer case studies with measurable outcomes.

## Included files
- `n8n/fallstudien-agent.n8n.json`
- `flowise/fallstudien-agent.flowise.json`
- `openai/agent.ts`
- `openai/builder-blueprint.md`
- `openai/.env.example`

## Ready-to-use status
This package is prefilled with:
- a concrete agent role
- prepared default prompt logic
- example business input
- output structure
- quality rules

## What the buyer still needs to do
- connect their own OpenAI API key
- optionally change the model
- replace sample business data with their real data
- in Flowise, map the JSON to the exact version/import path used in their installation

## Fast start
1. Import the n8n JSON into n8n or load the Flowise JSON into a Chatflow.
2. Add OpenAI credentials.
3. Run the agent with the included sample input.
4. Replace sample values with live business data.

## Best use case
Turns project notes into polished customer case studies with measurable outcomes.

## Evidence checklist for case-study drafts

Before requesting a draft, provide only information approved for publication.
A case-study agent must not invent a customer, results, measurements or quotes.

Use this input template:

| Field | What to provide |
| --- | --- |
| Context | Own project or named customer with publication permission |
| Baseline | Metric, units, date, sample size and test conditions |
| Intervention | Concrete changes that were actually implemented |
| Result | Observed measurements; distinguish measured values from estimates |
| Verification | Tests, source records and checks after release |
| Limitations | Missing field data, small samples, uncertainty and excluded claims |

For performance experiments, keep lab metrics separate from real-user field
metrics, revenue and search-ranking changes. Review every claim against the
evidence and remove confidential data before publication.

A worked example is the [KitzLabs measured shop performance case study](https://kitzlabs.ai/en/cases/website-seo-agent.html).
It shows before/after laboratory measurements with a small sample and explicitly
states what those results do not prove. Adapt the method, not the numerical results,
to your own project.
