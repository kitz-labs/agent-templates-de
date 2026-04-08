# Lead Qualification Agent

Qualifiziert neue Leads, bewertet Kaufwahrscheinlichkeit und priorisiert CRM-Follow-ups.

## Was der Käufer nach dem Import hat
- Vorbefüllte Standarddaten zum Sofort-Testen
- Agent-spezifischen Prompt und Output-Rahmen
- n8n Workflow mit OpenAI API Call
- Flowise Chatflow-Struktur mit Prompt-Defaults
- OpenAI Builder Blueprint + SDK Starter

## Standard-Testdaten
```json
{
  "lead_name": "Anna Huber",
  "company": "Huber Logistics GmbH",
  "industry": "Logistik",
  "employees": 85,
  "country": "Austria",
  "website": "https://example-logistics.at",
  "source": "Website Anfrage",
  "budget_signal": "10k-25k EUR",
  "pain_points": [
    "zu viele manuelle Supportanfragen",
    "keine AI-gestützte Lead-Vorqualifizierung",
    "hoher Aufwand im Backoffice"
  ],
  "requested_solution": "AI Kundenservice Agent + CRM Automatisierung",
  "timeline": "innerhalb von 30 Tagen",
  "decision_maker": "COO",
  "email_quality": "business email",
  "intent_signals": [
    "konkrete Anfrage",
    "klarer Use Case",
    "Budget-Hinweis vorhanden"
  ]
}
```

## Dateien
- n8n: `n8n/lead-qualifizierung-agent.n8n.json`
- Flowise: `flowise/lead-qualifizierung-agent.flowise.json`
- OpenAI SDK: `openai/agent.ts`
- OpenAI Builder: `openai/builder-blueprint.md`

## Nach dem Import anpassen
1. OpenAI API Key bzw. Credentials eintragen
2. Optional Modellname ändern
3. Beispiel-Daten durch eigene Kundendaten ersetzen
4. Bei Bedarf Sprache, Tone-of-Voice und Business-Regeln anpassen
