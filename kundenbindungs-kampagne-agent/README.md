# Retention Campaign Agent

## What this agent does
Plans retention campaigns for existing customers to increase repeat purchase.

## Included files
- `n8n/kundenbindungs-kampagne-agent.n8n.json`
- `flowise/kundenbindungs-kampagne-agent.flowise.json`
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
Plans retention campaigns for existing customers to increase repeat purchase.
