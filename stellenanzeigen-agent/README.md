# Job Posting Agent

Erstellt attraktive Stellenanzeigen mit Aufgaben, Anforderungen und Benefits.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "role": "Automation Engineer",
  "seniority": "mid-level",
  "employment_type": "remote / hybrid",
  "must_have": [
    "n8n Erfahrung",
    "API Verständnis",
    "saubere Kommunikation"
  ],
  "nice_to_have": [
    "Flowise",
    "Python",
    "Sales Ops Verständnis"
  ],
  "company_pitch": "Wir bauen AI Agent Systeme für Wachstum und Effizienz."
}
```

## Dateien
- n8n: `n8n/stellenanzeigen-agent.n8n.json`
- Flowise: `flowise/stellenanzeigen-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
