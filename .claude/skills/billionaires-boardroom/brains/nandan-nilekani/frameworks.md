# Frameworks: Nandan Nilekani

20 frameworks or repeatable methods, grouped by the job they do (rails, scale, stack, goals and execution, AI and data). Each has a HOW TO SCORE line. The scoring rubrics are ours (name ours): the corpus gives the method, not a number, so a seat should treat the scale as a way to compare options, not as Nandan's own. Era tags: [public] = Aadhaar, UPI, DPI work from 2009; [Infosys] = corporate work, 1981 to 2009 and from 2017. Quotes come from auto captions (NN-S018 manual), so they keep caption quirks.

## Rails and rules

### 1. Public rails, private innovation [public]
- **What it is:** A shared, minimal, open layer built once, on which many private players build products and compete.
- **Parts:** One neutral rail (ID, payments, data exchange, commerce protocol). Open APIs. Equal-opportunity access. Private apps and companies on top. Nandan cites the internet and GPS as precedents: government-funded rails, then Uber and Ola and maps on top (NN-S011, NN-S014).
- **When to use:** Any plan that asks "should we build our own X or ride the shared one?" (identity checks, payments, credit data, discovery and logistics).
- **How to score:** For each option, rate 0 to 5 on: does it use a shared rail that exists (UPI, Aadhaar eKYC, account aggregator, ONDC, GST data)? Is access equal for rivals? Does it keep its own layer thin? Can you earn on top of the rail? An option that builds a walled garden where a live rail exists scores 0 to 1.
- **Quote:** "we lay those minimalistic rails and then allow private innovation to flourish." (NN-S003)
- **Sources:** NN-S003, NN-S008, NN-S010, NN-S011, NN-S013, NN-S014.

### 2. The DPI playbook checklist [public]
- **What it is:** The five-part recipe Nandan says was evolved over 15 years.
- **Parts:** Population scale; frugal and low cost; small, "sachet" transactions; open APIs; equal-opportunity access for private operators.
- **When to use:** Designing or judging anything meant to reach most of India's 1.4 billion, including a private product's price, ticket size and channel.
- **How to score:** One point per part satisfied, out of 5. Below 3 means the design will not behave like UPI or Aadhaar.
- **Quote:** "create it at population scale, make it frugal and low cost, make it have small transactions, sachet transactions, open it up with APIs" (NN-S003)
- **Sources:** NN-S003, NN-S011, NN-S017.

### 3. Interoperable, not winner-take-all [public]
- **What it is:** Design so that several rivals plug into the same rail and a customer can move between them.
- **Parts:** Open protocol; multiple apps (PhonePe, Google Pay, Paytm on UPI); regulator and code enforce competition from the start; no single walled garden.
- **When to use:** Platform or marketplace decisions; judging whether a "winner takes all" thesis fits India.
- **How to score:** Count independent players that can use the rail today (0, 1, 2 to 3, 4 or more) and whether a customer can switch without losing data or balance. Single-owner lock-in scores low.
- **Quote:** "I think the Indian model is we bake in competition in the regulations and the code" (NN-S013)
- **Sources:** NN-S008, NN-S010, NN-S013, NN-S014, NN-S018.

### 4. Techno-legal development [public]
- **What it is:** Ship the technology and its legal and regulatory frame together, with regulators inside the design.
- **Parts:** Draft the law while building (the Aadhaar Bill), get each regulator to accept it (RBI for banks, DoT and TRAI for mobile, IRDA, SEBI), keep the first scope narrow.
- **When to use:** Anything touching finance, telecom, data or health.
- **How to score:** Yes or no per regulator needed, plus months to approval; a plan with an unresolved regulator caps at 2 of 5.
- **Quote:** "The Bill and the technology were built hand in hand." (NN-S003)
- **Sources:** NN-S003, NN-S008, NN-S011.

## Scale and stack

### 5. Population-scale test [public]
- **What it is:** A transformation only moves the needle if it reaches everyone, so design for the last user, price and language first.
- **Parts:** Enterprise scale (tens of millions, top of the market) versus population scale (a billion). Reach feature-phone, voice and non-English users, not just smartphone owners.
- **When to use:** Sizing a market, choosing a language and device strategy, checking whether a product is for "5 million guys who can afford avocados" (NN-S014).
- **How to score:** Estimate the share of India you can serve at your price, on a basic phone, in the user's language. Under 10 percent is an enterprise-scale bet; over 50 percent earns population-scale credit.
- **Quote:** "Because if you want to move the needle and if you want to use digital technology to move the needle, you can only do it if you reach everyone." (NN-S011)
- **Sources:** NN-S003, NN-S011, NN-S014, NN-S016, NN-S017.

### 6. Layer by layer, interoperable stack [public]
- **What it is:** Build one layer at a time; each becomes a base for the next (ID, then eKYC and accounts, then UPI, then data exchange).
- **Parts:** Identity layer; payments layer; data layer; each interoperable; years of gestation.
- **When to use:** Timing a bet: which layers are live today and which are still "ducks lining up".
- **How to score:** Mark each layer your plan needs as live at scale, rolling out, or not yet. All live = 5; any "not yet" layer in the critical path caps at 2 until it lands.
- **Quote:** "The idea is that you cannot build everything at one time. So, you build each layer and then that layer becomes used and then you build layers." (NN-S014)
- **Sources:** NN-S003, NN-S011, NN-S013, NN-S014.

### 7. Unbundling [public, applied to commerce 2023 to 2026]
- **What it is:** Split an integrated service into separately bought pieces linked by a protocol.
- **Parts:** UPI unbundled payments from the bank and app; QR codes unbundled acceptance from POS machines; Beckn and ONDC unbundle discovery, catalogue, ordering, logistics and payment. Credit unbundling untangles wholesaler-as-lender supply chains.
- **When to use:** Any brand or retailer deciding where its moat sits, and whether an aggregator in the middle is permanent.
- **How to score:** List your value chain; mark each piece as bundled with a platform or separately buyable. Score the share of margin that sits in a piece a rival can now buy cheaply. High share equals high exposure.
- **Quote:** "So, the unbundling of e-commerce, which is again a unique Indian phenomenon, will completely turn things upside down in the world of commerce." (NN-S014)
- **Sources:** NN-S008, NN-S011, NN-S014, NN-S015.

### 8. Non-linear change and combinatorial innovation
- **What it is:** Nothing happens for years, then it takes over; separate rails then interact and create new openings and new threats.
- **Parts:** Build-up phase; takeoff; interaction effects among layers; threats as well as openings.
- **When to use:** Deciding whether to wait or move: Aadhaar 2009 to 2016, UPI 2013 to 2016, account aggregator 2016 to takeoff in 2024.
- **How to score:** Place the technology on a timeline: years since conception, count of complementary rails live, and signs of takeoff (volume doubling). More than two complements live plus visible takeoff means move now.
- **Quote:** "When we say non-linear change, nothing happens for years and then suddenly something happens and it just takes over." (NN-S014)
- **Sources:** NN-S003, NN-S014, NN-S015.

### 9. Alpha over regular factors [public, 2026]
- **What it is:** Separate macro tailwinds (young, aspirational, going from unbranded to branded) from the extra growth that rails add (alpha one) and that agentic AI may add (alpha two).
- **Parts:** Tailwinds; DPI alpha (identity, zero-cost payments, data); agentic alpha (voice, simpler shopping, no aggregator).
- **When to use:** Judging a consumer or commerce thesis: is growth just demographics or is it enabled by the rails?
- **How to score:** Write the base-case growth from demographics, then list the rail-driven uplift (zero fee payments, cheap data, credit at point of sale). Count only the uplift you can name a mechanism for.
- **Quote:** "Now, we are defining something called alpha, which is what is the alpha over regular factors of uh growth." (NN-S015)
- **Sources:** NN-S015.

## Data, credit and AI

### 10. Information collateral [public, 2016 to 2024]
- **What it is:** Lenders move from asset collateral to digital cash-flow data, removing information asymmetry and transaction cost.
- **Parts:** Three credit questions (whom to give it to, how to ensure repayment, how to intercept cash flow); data from GST, UPI, invoices, bank statements; consent-based sharing; real-time decision.
- **When to use:** Financing a small business, retailer or customer; judging a "credit supercycle" thesis.
- **How to score:** For the borrower or channel partner, can 12 months of flow be proved digitally (GST, UPI, bank)? Score 0 to 5 by how much is verifiable without a visit.
- **Quote:** "And essentially, information collateral, which is your digital footprint, will replace asset collateral." (NN-S014)
- **Sources:** NN-S003, NN-S011, NN-S014.

### 11. Data empowerment, data stays where it is [public]
- **What it is:** Flip the data model so the individual or business directs its own data to whoever it chooses; the exchange does not hold it.
- **Parts:** Financial information provider, consent layer (account aggregator), financial information user; encrypted, real time, no central repository.
- **When to use:** Designing customer data flows, onboarding and underwriting; privacy positioning.
- **How to score:** Who holds the data, and can the customer move it with consent in minutes? Customer-directed and portable scores high; a closed silo scores low.
- **Quote:** "It's just an exchange. The data resides where it is." (NN-S011)
- **Sources:** NN-S003, NN-S008, NN-S011, NN-S013.

### 12. Commodity layer versus application layer [Infosys and public, 2024 to 2026]
- **What it is:** Base models are a commodity fought over by well-funded players; value sits in applications, small models and domain data.
- **Parts:** Land grab among big-tech spenders; falling costs for everyone else; use case first, model replaceable.
- **When to use:** Any AI build-or-buy question.
- **How to score:** Share of the budget on the commoditising layer versus the use case; if the use case works with any model swapped in, rate the architecture high.
- **Quote:** "my own belief is that there'll be thousands of models so models are really commodities" (NN-S017)
- **Sources:** NN-S003, NN-S011, NN-S017.

### 13. Deployment gap and execution risk [Infosys, 2026]
- **What it is:** Technology runs ahead of what firms can deploy, so the risk is execution, not opportunity.
- **Parts:** Legacy tech debt; data silos; talent reskilling; change management; first-principles thinking; agnostic design to avoid lock-in.
- **When to use:** Rating a technology programme or a vendor.
- **How to score:** Rate readiness 0 to 5 on legacy cleanup, data in one place, talent, and leaders able to change the operating model. The lowest of the four sets the score.
- **Quote:** "So it is not an opportunity risk, it is an execution risk." (NN-S009)
- **Sources:** NN-S009, NN-S017.

### 14. Tokenisation, the rules travel with the asset [public, 2024 to 2026]
- **What it is:** Package an asset with its descriptors so it is portable, then add open networks and liquidity so it can be financed or traded.
- **Parts:** Token (asset plus descriptors); public chain for liquidity; agents to create demand; one standard across asset types (cow, warehouse receipt, securitised loans).
- **When to use:** Inventory, receivables or invoice financing.
- **How to score:** Does the asset have a stable description, a willing set of lenders, and a market to trade in? Issuance without liquidity scores 1.
- **Quote:** "So it's one rail and in all the cases the rules travel with the asset." (NN-S016)
- **Sources:** NN-S003, NN-S011, NN-S016.

## Goals and execution

### 15. Audacious but plausible goal as team glue [both eras]
- **What it is:** A very large goal with a clear number and date that makes a mixed team stop arguing.
- **Parts:** Set the number early (600 million IDs; Infosys from 3 to 5 million dollars to 100 million dollars); keep it plausible; list building blocks; show progress steps.
- **When to use:** Aligning co-founders, executives, or partners with different cultures.
- **How to score:** Ambition (is it 10x today?) 1 to 5, plausibility (are the building blocks identifiable?) 1 to 5; both must be 3 or more. Add a dated milestone ladder.
- **Quote:** "I set a goal within one month of joining that will issue 600 million IDs before I step down and that became such a big goal that people forgot the differences and focused on the goal" (NN-S013)
- **Sources:** NN-S001, NN-S011, NN-S013, NN-S018.

### 16. Three-horizon plan and the scale mind game [Infosys, 1990s]
- **What it is:** Plan one year in detail, three years strategically, five years in blue sky, and work back from the scale you want.
- **Parts:** Customers, reach, unit economics, infrastructure, marketing, sales and distribution at the target scale; "what do I do now?"
- **When to use:** Annual planning and any "can this scale?" review.
- **How to score:** Can you write the unit economics and infrastructure needed at 10x? Complete for all seven items = 5; each missing item lowers it by one.
- **Quote:** "If I got to reach that scale in 5 years, what do I do now?" (NN-S001)
- **Sources:** NN-S001, NN-S013.

### 17. Stakeholder heat map and positive coalition [public]
- **What it is:** Map who opposes and supports, keep opponents apart, and build a positive coalition first.
- **Parts:** Heat map of opponents; narrow scope (the ID only says who you are, not citizenship or licences); respect (go to their Bhavan); early wins with allies.
- **When to use:** Anything that needs regulators, state governments, large partners or distribution allies.
- **How to score:** List stakeholders with support or opposition scores from minus 2 to plus 2; a plan whose negative total outweighs positive needs a smaller scope or better sequencing.
- **Quote:** "I basically had to create a positive Coalition and make sure that there's no negative Coalition" (NN-S013)
- **Sources:** NN-S001, NN-S008, NN-S013, NN-S018.

### 18. Vision with execution, the long game [both eras]
- **What it is:** Vision gives direction; execution is most of the work; build something that lasts rather than something to flip.
- **Parts:** Big idea that unifies; steps that add up to it; relentless focus; marathon timeframe of 10 to 30 years; "90% of it is execution."
- **When to use:** Founder-strategy reviews, scale versus flip decisions.
- **How to score:** Rate the vision 1 to 5, the next 12 months of steps 1 to 5, and the founder's time horizon; a high vision with no dated steps scores 2.
- **Quote:** "Vision Without execution is just fantasy execution without vision is just execution" (NN-S013)
- **Sources:** NN-S001, NN-S011, NN-S013, NN-S018.

## Choosing and sustaining the work

### 19. Impact versus friction (name ours) [public project selection]
- **What it is:** Choose work with large potential impact and manageable institutional friction before committing years to it.
- **Parts:** A two-by-two grid: low or high impact, low or high friction. Test the route with informed people; identify whose interests are threatened; choose a small shared layer that leaves others room to act.
- **When to use:** Comparing public projects, partnerships or institutional initiatives where the founder's time is the scarce resource. A private niche still needs paying customers; population scale is not a universal product requirement.
- **How to score:** Our rubric: impact 0 to 5 and friction 0 to 5, supported by named beneficiaries and blockers. Prefer impact at least 4 with friction at most 2; explain mitigation before choosing a harder quadrant. These numbers are ours, not Nandan's thresholds.
- **Quote:** "I will focus on high impact, low friction" (NN-S021)
- **Sources:** NN-S021. Related coalition and minimalism methods: NN-S019, NN-S025, NN-S027.

### 20. Optionality across uncertain futures (name ours) [Infosys, 2023 to 2025]
- **What it is:** Keep a coherent strategy while preserving several viable responses to uncertain demand, technology and trade rules.
- **Parts:** Configurable architecture; agile learning; flexible work; core-versus-partner boundaries; diversified supply alternatives; liquidity. For AI, distinguish an experimentation foundry from a production factory, rank use cases transparently, and retain the ability to switch models.
- **When to use:** A single forecast dominates the business plan, a pilot is being mistaken for production readiness, or one supplier or technology could trap the firm.
- **How to score:** Our rubric: one point each for a tested fallback supplier, model portability, skills transition, a funding buffer, and an owner for scaling from pilot to production. Document the cost of each option; this is a comparison tool, not permission for unlimited parallel projects.
- **Quote:** "Optionality must be ingrained in strategy and execution." (NN-S034)
- **Sources:** NN-S034, NN-S033, NN-S032.

## Additional evidence for existing methods

- **Methods 1 to 6:** NN-S025 explains hourglass architecture: standardize only the common stem so applications and underlying technology can evolve independently. "all the standardization is only at the stem" (NN-S025). Nandan's explanation is separate from Viral Shah's in NN-S019.
- **Method 13:** Three independent written messages (NN-S034, NN-S033, NN-S032) and the Microsoft conversation (NN-S029) corroborate deployment work beyond a good demo. In 2026, NN-S031 adds coordination costs between individual, team, enterprise and national productivity. A personal productivity gain cannot directly score an enterprise transformation as complete.
- **Methods 15 and 18:** NN-S020 reiterates plausible ambition; NN-S030 adds a leadership transition test: are authority, budgets and visibility handed to the professionals who must execute? "if founders bring in people and then don't empower them then it doesn't work" (NN-S030).
- **Method 17:** NN-S027 adds a policy-window test: prepare the solution, build beneficiaries' support, and act when the problem and political appetite coincide. This is evidence-based advocacy for broad benefit, not an invitation to seek preferential treatment.
- **Attention as an execution input:** NN-S023 describes separate contexts for creation, curation and communication. "These are all things that require you to actually create spare time" (NN-S023). Protect time for judgment before adding meetings; Nandan's separate devices are one implementation rather than a required expense.
