/**
 * ============================================================
 * STANDARD SMART CONTRACT TEMPLATES
 * ============================================================
 * Deeds does not allow any custom, human-drafted legal terms
 * between users. Every Task or Marketplace transaction MUST
 * attach exactly one of these pre-approved, immutable
 * templates. The platform operator does not draft, negotiate,
 * or modify agreement terms on a per-transaction basis — this
 * removes the platform from any legal-drafting or intermediary
 * role and keeps liability strictly between the peer parties.
 */

export type SmartContractTemplateId =
  | 'TASK_STANDARD_V1'
  | 'TASK_RECURRING_V1'
  | 'MARKETPLACE_GOODS_V1'
  | 'MARKETPLACE_DIGITAL_V1'

export interface SmartContractTemplate {
  id: SmartContractTemplateId
  appliesTo: 'tasks' | 'marketplace'
  title: string
  summary: string
  clauses: string[]
}

export const SMART_CONTRACT_TEMPLATES: SmartContractTemplate[] = [
  {
    id: 'TASK_STANDARD_V1',
    appliesTo: 'tasks',
    title: 'Standard Task Agreement',
    summary: 'Default peer-to-peer terms for a single, one-off task engagement.',
    clauses: [
      'The Requester and the Provider enter this agreement directly with each other; Deeds is not a party to it.',
      'Funds equal to the agreed price are locked in an automated on-chain escrow the moment the Provider is accepted.',
      'Escrow funds release automatically to the Provider upon mutual confirmation of completion by both parties.',
      'If either party raises a dispute before mutual confirmation, funds are frozen and routed to the automated decentralized jury system.',
      'Neither Deeds nor its creators/operators guarantee task quality, timeliness, or outcome, and hold no liability for performance failures by either party.',
      'The Provider confirms the task falls within an approved category and does not involve any prohibited good or service.',
    ],
  },
  {
    id: 'TASK_RECURRING_V1',
    appliesTo: 'tasks',
    title: 'Recurring Task Agreement',
    summary: 'Terms for tasks that repeat on a schedule (e.g., recurring cleaning, tutoring sessions).',
    clauses: [
      'The Requester and the Provider enter this agreement directly with each other; Deeds is not a party to it.',
      'Each occurrence of the recurring task is escrowed and released independently upon mutual confirmation of that occurrence.',
      'Either party may terminate future occurrences at any time; completed and confirmed occurrences are final.',
      'Disputes on any single occurrence are routed to the automated jury system without affecting other occurrences.',
      'Neither Deeds nor its creators/operators guarantee performance and hold no liability for either party\u2019s conduct.',
    ],
  },
  {
    id: 'MARKETPLACE_GOODS_V1',
    appliesTo: 'marketplace',
    title: 'Standard Goods Sale Agreement',
    summary: 'Default peer-to-peer terms for the sale of a physical item.',
    clauses: [
      'The Buyer and the Seller enter this agreement directly with each other; Deeds is not a party to it and never takes possession of the goods.',
      'Funds equal to the agreed price are locked in an automated on-chain escrow at the moment of purchase.',
      'Escrow funds release automatically to the Seller upon the Buyer\u2019s confirmation of receipt, or automatically after the platform\u2019s default confirmation window elapses without a dispute.',
      'If the Buyer raises a dispute before confirmation, funds are frozen and routed to the automated decentralized jury system.',
      'The Seller confirms the item falls within an approved category and is not a prohibited good.',
      'Neither Deeds nor its creators/operators guarantee item condition, authenticity, or delivery, and hold no liability for either party\u2019s conduct.',
    ],
  },
  {
    id: 'MARKETPLACE_DIGITAL_V1',
    appliesTo: 'marketplace',
    title: 'Digital Asset / Licensed Software Agreement',
    summary: 'Terms for the sale of digital assets, templates, or licensed software scripts.',
    clauses: [
      'The Buyer and the Seller enter this agreement directly with each other; Deeds is not a party to it.',
      'Funds are locked in escrow at purchase and released automatically to the Seller once the Buyer confirms successful delivery/access.',
      'The Seller warrants that they hold the rights or license needed to resell the digital asset.',
      'Disputes over non-delivery or licensing issues are routed to the automated decentralized jury system.',
      'Neither Deeds nor its creators/operators guarantee functionality, licensing validity, or fitness for purpose, and hold no liability for either party\u2019s conduct.',
    ],
  },
]

export function getTemplateById(id: string): SmartContractTemplate | undefined {
  return SMART_CONTRACT_TEMPLATES.find((t) => t.id === id)
}

/** Deterministically selects the single applicable template for a listing —
 *  the user only ever picks from this closed list with one click, never
 *  drafts or edits terms. */
export function resolveTemplateForListing(section: 'tasks' | 'marketplace', isRecurring = false): SmartContractTemplate {
  if (section === 'tasks') {
    return SMART_CONTRACT_TEMPLATES.find((t) => t.id === (isRecurring ? 'TASK_RECURRING_V1' : 'TASK_STANDARD_V1'))!
  }
  return SMART_CONTRACT_TEMPLATES.find((t) => t.id === 'MARKETPLACE_GOODS_V1')!
}
