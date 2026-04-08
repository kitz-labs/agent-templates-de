# Candidate Screening Agent

Bewertet Bewerberprofile gegen Stellenanforderungen und erstellt Interview-Empfehlungen.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "candidate_name": "David Klein",
  "role": "Automation Engineer",
  "cv_highlights": [
    "3 Jahre n8n",
    "Arbeit mit REST APIs",
    "Basic Python",
    "Kundenkommunikation"
  ],
  "concerns": [
    "keine Flowise Erfahrung"
  ],
  "job_requirements": [
    "n8n",
    "API Verständnis",
    "selbstständiges Arbeiten",
    "saubere Doku"
  ]
}
```

## Dateien
- n8n: `n8n/bewerberauswahl-agent.n8n.json`
- Flowise: `flowise/bewerberauswahl-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
