# Knowledge Base Answer Agent

Erzeugt hilfreiche Antworten aus internen Wissensbausteinen inklusive Verweis auf Lücken.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "question": "Wie setze ich den API-Key für das n8n Template?",
  "knowledge_snippets": [
    "In n8n kann der OpenAI API Key als Umgebungsvariable OPENAI_API_KEY gesetzt werden.",
    "Alternativ kann ein Credential für HTTP Requests verwendet werden.",
    "Nach dem Import müssen Modellname und Endpunkt geprüft werden."
  ]
}
```

## Dateien
- n8n: `n8n/wissensdatenbank-antwort-agent.n8n.json`
- Flowise: `flowise/wissensdatenbank-antwort-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
