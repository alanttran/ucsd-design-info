---
title: How much context to give AI in design work
summary: >-
  Give it everything about the constraints. Keep the decision. A practical list of what
  goes in, what stays out, and where the line actually sits.
order: 3
questions:
  - How much context should we be giving AI in design work — pain points, reasoning behind decisions — versus just layout/brand guidelines?
  - Where's the line between the "human" side of design and what AI can handle?
---

<!-- ALAN: draft. -->

Short answer: far more than most people give, and the limit is not about quantity.

Most people underfeed these tools badly. They paste a brand guideline and a screen
description and then feel let down by a generic result. Of course it was generic — you
described a category, so you got the average of that category.

## Give it the constraints, all of them

Everything that *bounds* the solution should go in. That includes the things that feel
too messy or too internal to be worth typing:

- Who the user actually is, in specifics. Not "busy professionals" — a lab scientist who
  is wearing gloves, standing, and cannot touch a keyboard.
- What they are trying to accomplish, and what happens to them if the software gets it
  wrong. Stakes shape everything.
- What has already been tried and why it failed. This is the highest-value context you
  own and it is the one people leave out most often.
- The real constraints — the legacy component you cannot replace, the two-week timeline,
  the VP who has vetoed this pattern twice.
- What "good" would look like, concretely enough to check.

Your pain points and the reasoning behind past decisions absolutely belong in that list.
That is not the human part you are protecting. That is the raw material that makes the
output specific rather than generic.

## Keep the decision

What stays with you is not information. It is authority.

The line is not "AI does layout, humans do empathy." It is: the model can hold and
process the whole context, and it can generate options that respect it. You decide which
option ships, and you own the consequences of that. Feeding it your reasoning does not
transfer the judgment — it just means the options you are choosing among are better ones.

There is one real caveat. Once you have told it your reasoning, it will tend to agree
with you and build on it. That is a genuine failure mode, and the fix is to ask
explicitly for the opposing case. "Here is why I made this decision — now argue that it
is wrong" produces something much more useful than open-ended feedback.

## The practical limits

**Confidentiality.** Unreleased product plans, user data, anything under NDA — that is
governed by your employer's policy, not by your judgment about what would be helpful.
Learn the policy before you need it. This is the constraint that actually ends careers,
and at a company like a regulated biotech it is taken very seriously.

**Real people's data.** Interview transcripts and user recordings belong to the people
who gave them to you, under whatever terms they agreed to. Consent for a research study
is not consent to be processed by a third-party service. Anonymize, or use whatever
approved internal tooling exists.

**Diminishing returns.** Past a point, more context stops helping and starts diluting.
When output quality plateaus, the fix is usually sharper constraints, not more words.

## A simple test for where the line is

Ask yourself: *if this turns out badly, who has to answer for it?*

If the answer is you, then that decision is yours to make, however much help you had
making it. If the answer is nobody — a layer naming convention, a first-draft
alt-text pass, forty spacing variations — automate it without a second thought and get
your afternoon back.

Most of the anxiety about this line comes from applying the same caution to both kinds of
work. Be genuinely careful about the first category. Be shameless about the second.
