# Social Caption Agent

Schreibt Social-Media-Captions mit Hook, Mehrwert, CTA und passenden Hashtags.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "topic": "AI Agent automatisiert Lead Qualifizierung",
  "audience": "Unternehmer und Agenturinhaber",
  "key_points": [
    "spart Zeit im Vertrieb",
    "priorisiert Leads automatisch",
    "funktioniert mit n8n und OpenAI"
  ],
  "offer": "Demo Call buchen",
  "language": "de"
}
```

## Dateien
- n8n: `n8n/beitragstext-agent.n8n.json`
- Flowise: `flowise/beitragstext-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
