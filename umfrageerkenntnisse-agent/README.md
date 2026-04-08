# Survey Insights Agent

Fasst Umfrageergebnisse in Muster, Spannungen und nächste Schritte zusammen.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "survey_topic": "Onboarding Zufriedenheit",
  "responses": [
    "Setup war schnell, aber Dokumentation fehlte.",
    "Kickoff war super strukturiert.",
    "Mehr Klarheit zu Deadlines wäre hilfreich.",
    "Technische Einrichtung war einfacher als erwartet."
  ],
  "sample_size": 42
}
```

## Dateien
- n8n: `n8n/umfrageerkenntnisse-agent.n8n.json`
- Flowise: `flowise/umfrageerkenntnisse-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
