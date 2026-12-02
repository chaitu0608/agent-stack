---
tags: [guide, grok-bot]
---

# Step 1 · Safety net

A Bot acts as you, with your access. Put the limits in **Settings**, not only in prompts: Settings rules are checked on every risky action, whatever a chat says.

## Seven "Ask first" rules

Settings → General → Bot → **Custom rules**. Add each as **Ask first**:

```text
Ask first before sending any email, message, invite or reply to a person or company. Messages between my own Bots are fine.
Ask first before posting, replying, liking, reposting or following anywhere.
Ask first before any payment, purchase, checkout, booking, subscription change or cancellation.
Ask first before deleting any email, event, file or folder, or emptying a file.
Ask first before signing in to a bank, broker, exchange or wallet, or changing any password or security setting.
Ask first before creating, accepting, declining or moving any calendar event.
Ask first before creating, changing or deleting a routine or trigger.
```

An Ask first rule always stops the action and shows you a card, even if an Allow rule also matches.

## Three more switches

- **Your computer:** Settings → Computer → Your computer → *Execution on this computer* → **Never allow**. The Bots have their own cloud computer.
- **Payments:** when a Bot asks for a card in a Secure Form, leave **"Securely save to Bot's vault" unchecked**. A saved card can be used at checkout without asking each time.
- **Time zone:** set it explicitly (Settings → General → Bot → Timezone) so schedules don't drift when you travel.

Next: [[Step 2 · Team Builder]].
