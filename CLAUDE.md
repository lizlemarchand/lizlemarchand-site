# CLAUDE.md: lizlemarchand.com

This is Liz Lemarchand's website (Lemarchand: one word, no capital M). It's a static site on Netlify. Pushing to `main` on GitHub (lizlemarchand/lizlemarchand-site) deploys it live, so always ask Liz before you push.

## Who Liz is
Certified NLP life coach with 25 years in sales and marketing. Founder of the Skool community **Money & Growth for Women**. She helps women in business stop swinging between **bulldozer** and **people pleaser** and land in the **calm, confident middle**. She is not a "sales coach"; she helps women sell with calm confidence and self-worth.

Voice: casual, funny (she does stand-up), real, direct, warm. Never pushy, never bro-marketing, never fake.

## The non-negotiable rule: Clear. Kind. True.
Every word on this site is written in Liz's name and must pass Clear. Kind. True.
- **Clear:** say what you mean. No vague language, over-explaining, or apologizing.
- **Kind:** respect her and the reader. Kind is not agreeable or soft.
- **True:** stand behind it. No seeking permission, no minimizing value.

### Banned permission signals (never write these in Liz's voice)
- "no pressure", "no-pressure", "no pitch"
- "when you're ready", "whenever you're ready", "upgrade when you're ready"
- "if it feels right", "only if it feels right", "totally up to you"
- "feel free to", "just checking in", "no obligation", "sorry to bother"
- "it might be worth a look", "it might be time to", "what are you waiting for?"
- Apologizing for the price, discounting before anyone asks

Exception: blog posts that **teach** against these phrases (for example "Stop Saying 'No Pressure' on Sales Calls") may quote them. Quoting to teach is fine; using them is not.

Instead: name the offer, what it does for her, and the price, then give one clear next step (a button or a yes/no question).

## Every page and CTA
- One clear next step per section. A button beats a vague link.
- The community is free to join (from December 2026). The lead magnets (Decoder, Audit, Scorecard) are free too.
- Name prices plainly: Premium $37/month or $347/year, VIP $275/month (VIP is closed to new members from Dec 26, 2026).
- The method is always written in this order: **Clear. Kind. True.** (never "Kind, Clear, and True").
- Blog post CTAs point to the Sales Conversation Decoder.
- The archetype quiz is retired (Nov 2026). The front door is the Sales Freeze Scorecard (sales-freeze-scorecard.html), which keeps the Netlify form name "archetype-quiz-leads" so the systeme.io connection and "Website Quiz" tag keep working. Never rename that form.
- **Front door:** on this website, the Sales Freeze Scorecard leads to the Sales Conversation Decoder. The website is the organic/SEO lead engine. YouTube, Instagram and Facebook point to the Skool About page (https://www.skool.com/money-growth-for-women-2353/about), not to this site.

## Lead magnets and email (systeme.io)
Forms are Netlify Forms; contacts land in systeme.io with a tag:
- Sales Conversation Decoder → tag "Sales Conversation Decoder"
- Permission Signals Audit → tag "Permission Signals Audit"
- Sales Freeze Scorecard (form "archetype-quiz-leads") → tag "Website Quiz" → Quiz Welcome sequence (Freeze Point emails). Never rename archetype-quiz-leads.
- The Netlify form "workshop-invitation" is retired (Dec 2026): the workshop page links straight to the Skool About page. Its Zap stays but receives nothing. thank-you-workshop.html still exists, but nothing links to it.
- Newsletter → tag "Newsletter"
systeme.io plan caps automation rules at 10, so check before adding a new tag-triggered sequence.

## The Permission Signals Detector
Premium-only tool at permission-signals.html, gated by password. Analysis runs through Netlify functions (`netlify/functions/analyze-*`) as a background job.

## Before you finish any change
1. Search the changed files for the banned phrases above.
2. Read every CTA aloud: does it say what she gets and what to do next?
3. Show Liz the diff. Push only when she says so.
