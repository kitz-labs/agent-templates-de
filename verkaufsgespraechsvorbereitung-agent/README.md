# Sales Call Prep Agent

Bereitet Verkaufsgespräche mit Recherche, Fragen und Gesprächsstrategie vor.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "prospect": "UrbanCare Clinics",
  "industry": "Healthcare",
  "known_pain_points": [
    "hohes Anrufvolumen",
    "Terminchaos",
    "manuelle FAQ-Antworten"
  ],
  "call_goal": "Discovery und Next Step sichern",
  "call_duration_minutes": 30
}
```

## Dateien
- n8n: `n8n/verkaufsgespraechsvorbereitung-agent.n8n.json`
- Flowise: `flowise/verkaufsgespraechsvorbereitung-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
