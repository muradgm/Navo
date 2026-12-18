# Today Decision Engine foundation

The Today Decision Engine is the product layer that turns the active destination pack plus current trip context into a recommended next move.

## Contract

Input:

```js
buildTodayDecision(destination, {
  weather,
  energy,
  budgetEur,
  selectedIds,
  lang,
});
```

Output:

```js
{
  destinationId,
  label,
  primaryPlan,
  backupPlan,
  avoidedOptions,
  confidence, // deterministic fit score, not a probability
  budget,
  riskFlags,
}
```

## Current scope

This is a deterministic foundation, not an AI call.

It scores activities by:

- already selected items
- weather fit
- traveler energy
- budget pressure
- family suitability
- route friction from destination route metadata

## Product rule

The engine must never pretend to know live conditions it does not have. It can use the active weather mood and destination data, but it should keep explanations practical and constraint-based.

## Budget contract

Destination packs declare native currency. The engine includes the estimated lunch and snack buffer in the daily budget, selects ranked activities only when affordable, and retains every explicitly selected activity even when the total exceeds budget. Over-budget plans carry a warning and cannot be auto-applied. Manual edits remain available. CHF-to-EUR is an explicitly approximate planning conversion.
