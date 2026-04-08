# Email Copywriting Agent

Erstellt verkaufsstarke E-Mails für Launches, Follow-ups oder Nurture-Kampagnen.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "campaign_type": "follow-up nach Demo",
  "offer": "AI Agent Implementierung",
  "audience_pain": "zu viel manuelle Kommunikation und unqualifizierte Leads",
  "desired_action": "Termin bestätigen",
  "tone": "professionell direkt",
  "language": "de"
}
```

## Dateien
- n8n: `n8n/email-werbetext-agent.n8n.json`
- Flowise: `flowise/email-werbetext-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
