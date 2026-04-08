# Newsletter Agent

Schreibt Newsletter mit klarer Struktur, Storyline und CTA.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "topic": "Warum AI Agents 2026 kein Nice-to-have mehr sind",
  "audience": "KMU Geschäftsführer",
  "core_message": "Wer repetitive Kommunikation nicht automatisiert, verliert Marge und Geschwindigkeit.",
  "cta": "Strategiegespräch buchen"
}
```

## Dateien
- n8n: `n8n/newsletter-agent.n8n.json`
- Flowise: `flowise/newsletter-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
