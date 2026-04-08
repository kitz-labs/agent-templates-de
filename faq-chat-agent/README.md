# FAQ Chat Agent

Beantwortet häufige Kundenfragen auf Basis vorgegebener Wissensbausteine.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "customer_question": "Wie schnell könnt ihr einen AI Agent für unseren Support live bringen und gibt es Slack Support?",
  "language": "de",
  "knowledge_snippets": [
    "Erstberatung kostenlos 30 Minuten.",
    "Implementierung Standardprojekte 7-21 Tage.",
    "Slack Support ab Pro Paket verfügbar.",
    "Preise hängen vom Scope ab und werden individuell kalkuliert."
  ]
}
```

## Dateien
- n8n: `n8n/faq-chat-agent.n8n.json`
- Flowise: `flowise/faq-chat-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
