import { LegalPage } from "../legal";
import { meta } from "../seo";

const path = "/terms-and-conditions";
export const metadata = meta(path);

const sections = [
  [
    "Website information",
    "OIKKO describes a proposed member-based model for pooling savings to support productive businesses in Bangladesh. Project examples, target figures and dashboard previews are illustrative. They do not establish actual returns, available investments or personal financial advice.",
  ],
  [
    "Membership and verification",
    "Submitting an inquiry or application does not create membership. Review the eligibility criteria, provide accurate information and complete the required checks through the designated membership process. Confirm approval and the applicable written terms before making a payment.",
  ],
  [
    "Monthly contributions",
    "The proposed minimum contribution is ৳1,000 per month. Twelve payments at this amount total ৳12,000 before any profit or loss. Use only officially authorized payment channels and keep your receipts. Check with OIKKO before contributing for another person.",
  ],
  [
    "Profit, loss and investment risk",
    "OIKKO’s proposed Shariah-oriented partnerships offer no fixed interest or guaranteed profit. Results depend on business performance and the applicable agreement. You could lose part or all of your capital. Check how losses, expenses and profits are allocated and seek independent advice if needed.",
  ],
  [
    "Withdrawals and membership exit",
    "Withdrawal requests are subject to review. Access to funds depends on membership terms, existing investment commitments and business liquidity. Before joining, check notice periods, charges, cancellation rules and payment timing in writing. Immediate repayment is not guaranteed.",
  ],
  [
    "Responsible use",
    "Use the site lawfully. Do not impersonate someone else, submit misleading information, send spam or attempt to access another person’s records. Read our Privacy Policy before sharing personal details.",
  ],
  [
    "Updates and questions",
    "Check the date above when reviewing these website terms. For a question or complaint about a contribution, withdrawal or project, contact OIKKO with the relevant reference and date. Your signed agreements and applicable law govern your specific rights and obligations.",
  ],
] as const;

export default function TermsAndConditions() {
  return (
    <LegalPage
      path={path}
      summary="These terms cover use of the OIKKO website. Review the separate written membership and project agreements before committing funds."
      sections={sections}
    />
  );
}
