// Editorial allowlist. Every passage must match the linked public section.
// No crawling, database queries, uploads, document loaders or URL resolution.
const passages = [
 ['strategy','Social strategy','We define who you want to reach, choose the right channels and turn your brand voice into a practical content plan.'],
 ['creation','Reels and content','We develop short Instagram Reel concepts, opening hooks, shot lists and captions for your approval. Graphics and carousels can support the Reels plan. We scope filming and editing separately.'],
 ['management','Social management','We run a shared content calendar, coordinate approvals and publish on the channels we agree on once access is in place. Comment and message coverage is scoped separately.'],
 ['paid','Paid social planning','Ask about paid social planning and ad creative. We agree on the scope before work begins, and you approve the budget and creative.'],
 ['process','Our process','Tell us what you want social media to do for your business. We agree on what to make, where to post and how often. We share drafts in Studio. You give feedback and approve what goes live. We look at the results together and decide what to repeat or change.'],
 ['about','About Buzz Lift','Buzz Lift is a social media marketing agency for teams that want to show up consistently online. We keep the plan, drafts, feedback and results in one shared space so you can see what is ready and what needs your input.'],
 ['contact','Get in touch','Tell us your goal and where you need help. We’ll review your inquiry and reply by email about what we can take on. All fields are required.'],
 ['reporting','Performance reviews','We review the numbers your channels provide, show which posts got attention and agree on what to try next.']
]
export const sources=Object.freeze(passages.map(([id,title,text])=>Object.freeze({id,title,text,href:'#'+id})))
