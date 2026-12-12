# Notes for the client agreement

Points to include when the Ceyflow client agreement is next updated. Plain-language notes, not legal text:
have a lawyer turn them into the final wording.

## Ownership

- **The code is Ceyflow's product.** The client gets the right to **use** it for their own business while
  the agreement is active. The client does not own the code and may not copy, resell or share it.
- The code lives in Ceyflow's own GitHub account (`ceyflow`), in a private repo per client. The client
  does not need a GitHub account.
- **The client owns their data** (orders, customers, staff records) and can ask for a full export at any time.
- **The client owns their domain** (for example `servepak.lk`), registered in their name.

## Where things run

- **Database:** in the client's own Supabase account. The client adds Ceyflow with the **Developer** role
  (not Owner or Admin, so it does not use up Ceyflow's two free projects).
- **Website hosting:** in Ceyflow's account (Cloudflare Pages or GitHub Pages).
- **Hosting costs:** free while the client's usage stays within Supabase's free limits. If the client
  grows past them, the client pays the upgrade (Supabase Pro is about $25 a month), or it is added to
  their monthly fee.

## Payment

- **Setup fee:** 50% to start work, 50% at go-live.
- **Monthly fee:** billed in advance. Covers support, small changes and looking after the system.
- **SMS credits** are paid by the client to their SMS provider (for example send.lk).
- **Custom work** outside the agreed package is quoted separately.

## If the client leaves

- Ceyflow gives the client a full export of their data.
- The client's right to use the code ends. The system is switched off after the export.

## Data protection

- Ceyflow handles the client's customer data only to run the system, and follows Sri Lanka's
  Personal Data Protection Act.
- Free Supabase plans have no automatic backups: Ceyflow takes a regular manual backup (for example weekly).
