# Cold Outreach Agent

Schreibt personalisierte Kaltakquise-Nachrichten für E-Mail oder LinkedIn.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "prospect_name": "Thomas Berger",
  "company": "Berger Fensterbau",
  "industry": "Handwerk / Fensterbau",
  "observations": [
    "viele wiederkehrende Kundenfragen",
    "Kontaktformular vorhanden",
    "wahrscheinlich manueller Angebotsprozess"
  ],
  "offer": "AI Agent zur Lead-Qualifizierung und Terminbuchung"
}
```

## Dateien
- n8n: `n8n/kaltakquise-agent.n8n.json`
- Flowise: `flowise/kaltakquise-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
