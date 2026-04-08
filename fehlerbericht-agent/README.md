# Bug Report Agent

Strukturiert Fehlermeldungen in reproduzierbare Bug Reports für Dev-Teams.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "reported_by": "Maria",
  "environment": "Chrome 123 / macOS",
  "issue": "Beim Hochladen einer PDF erscheint nach 5 Sekunden ein Timeout und die Datei wird nicht gespeichert.",
  "frequency": "immer",
  "severity_hint": "blockiert Nutzung",
  "steps_observed": [
    "Login",
    "Projekt öffnen",
    "Upload klicken",
    "PDF auswählen",
    "Fehler nach kurzer Zeit"
  ]
}
```

## Dateien
- n8n: `n8n/fehlerbericht-agent.n8n.json`
- Flowise: `flowise/fehlerbericht-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
