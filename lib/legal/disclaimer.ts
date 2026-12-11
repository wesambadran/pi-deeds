/**
 * Mandatory First-Login Terms of Service & Disclaimer.
 * Bump DISCLAIMER_VERSION whenever the text changes materially —
 * consent is re-requested from every user when the version changes.
 */
export const DISCLAIMER_VERSION = '1.0.0'

export const DISCLAIMER_TITLE = 'Terms of Service & Legal Disclaimer'

export const DISCLAIMER_SECTIONS: { heading: string; body: string }[] = [
  {
    heading: 'Neutral Technical Platform Only',
    body:
      'Deeds is an independent, neutral, technical peer-to-peer (P2P) software platform built on the Pi Network. Deeds is NOT a financial intermediary, escrow agent, broker, partner, employer, or guarantor of any transaction, task, or item listed by users.',
  },
  {
    heading: 'Zero Liability for Creators & Operators',
    body:
      'The creators, developers, and operators of Deeds hold zero liability for the quality, safety, legality, delivery, or execution of any service or good exchanged between users. All agreements are formed directly between the peer parties using the platform\u2019s standard smart contract templates.',
  },
  {
    heading: 'Automated, Non-Custodial Process',
    body:
      'Funds are locked and released via automated on-chain escrow smart contracts. Disputes are resolved exclusively by a decentralized, randomized jury of peers. Deeds does not manually hold funds, mediate disputes, or moderate outcomes.',
  },
  {
    heading: 'Prohibited Categories',
    body:
      'You agree that you will never post, request, offer, or sell any of the following, under any circumstance: alcohol; narcotics or drugs; pork or pork products; firearms or weapons; prostitution, immoral services, or suspicious massage-parlor services; or dating services. Violations result in immediate automated account restriction.',
  },
  {
    heading: 'Approved Categories Only',
    body:
      'All listings must be created using the platform\u2019s pre-defined cascading category and subcategory menus. Free-text titles are not accepted anywhere on the platform.',
  },
  {
    heading: 'User Acknowledgement',
    body:
      'By tapping "I Understand & Agree" you confirm you have read this disclaimer, you are contracting solely with the other peer user, and you accept sole responsibility for the legality and quality of what you post or purchase.',
  },
]
