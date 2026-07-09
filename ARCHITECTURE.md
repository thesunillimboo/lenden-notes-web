# LenDen Notes Web Architecture

> **Version:** 1.0.0  
> **Status:** Active  
> **Project:** LenDen Notes Web  
> **Framework:** Astro  
> **Last Updated:** Day 1

---

# Purpose

This document defines the architecture, philosophy, and long-term direction of the official LenDen Notes website.

It serves as the primary reference for future development and should be reviewed before introducing major architectural changes.

The goal is to ensure that the website remains simple, scalable, maintainable, and consistent as the product evolves.

---

# Vision

LenDen Notes Web is more than a marketing website.

It is the digital home of LenDen Notes.

It exists to:

- Introduce the product
- Build trust
- Convert visitors into app users
- Educate users
- Provide support
- Grow through search engines
- Become a trusted knowledge source for AI systems

The website should continue to grow alongside the mobile application without requiring architectural redesign.

---

# Product Philosophy

The website must reflect the philosophy of the mobile app.

## Core Values

- Simple
- Calm
- Trustworthy
- Practical
- Human
- Fast

The website should never feel overwhelming.

Users should immediately understand:

- What LenDen Notes is
- Who it is for
- Why it exists
- Why they should trust it
- How to start using it

---

# Success Criteria

The website succeeds when it:

- Converts visitors into app downloads
- Answers user questions without support
- Ranks for high-value search queries
- Builds long-term authority
- Scales without redesign

---

# Primary Goals

## Goal 1

Increase Android installs.

---

## Goal 2

Prepare for iOS launch.

---

## Goal 3

Build long-term SEO authority.

---

## Goal 4

Reduce support requests.

---

## Goal 5

Become the most trusted resource for personal lending and borrowing management.

---

# Website Identity

The website is:

- Product Website
- Download Hub
- Documentation Site
- Help Center
- Blog
- Knowledge Base

It is **not** simply a landing page.

---

# Target Audience

Primary users:

- Friends lending money
- Family lending money
- Personal borrowing
- Small informal businesses
- Students
- Freelancers
- Nepali community
- UK diaspora
- Anyone tracking informal debts

---

# Technology Stack

## Framework

Astro

Reason:

- Static-first
- Excellent SEO
- Extremely fast
- Markdown-first
- Minimal JavaScript
- Future-proof

---

## Styling

CSS

(No CSS framework unless there is a strong future need.)

---

## Content

Astro Content Collections.

Markdown first.

---

## Deployment

GitHub

↓

Coolify

↓

DigitalOcean VPS

---

## Analytics

Phase 1

Cloudflare Analytics

Phase 2

Google Search Console

Possible future:

- Plausible
- PostHog

---

## Forms

Phase 1

Formspree

Phase 2

Supabase

---

## Newsletter

Future:

Brevo

or

MailerLite

---

# Folder Structure

```text
src/
│
├── assets/
│
├── components/
│   ├── common/
│   ├── layout/
│   ├── marketing/
│   └── seo/
│
├── content/
│   ├── blog/
│   ├── help/
│   └── faq/
│
├── layouts/
│
├── pages/
│
├── styles/
│
└── utils/
```

---

# Component Philosophy

Everything should be reusable.

Avoid page-specific components whenever possible.

Good:

```
FeatureCard
```

Bad:

```
HomepageFeatureCard
```

Good:

```
Button
```

Bad:

```
GreenDownloadButton
```

Components should solve problems, not pages.

---

# Layout System

## BaseLayout

Every page inherits from BaseLayout.

Responsibilities:

- HTML structure
- Global CSS
- Meta tags
- Favicon
- Default SEO

---

## MarketingLayout

Used for:

- Homepage
- Features
- About
- Download

Includes:

- Header
- Footer

---

## ArticleLayout

Used for:

- Blog
- Guides

---

## HelpLayout

Used for:

- Help articles

---

## LegalLayout

Used for:

- Privacy
- Terms

---

# Information Architecture

## Primary Navigation

- Features
- Blog
- Help
- Download

Logo returns to homepage.

---

# Planned Pages

/

Homepage

---

/download

Universal download page.

Every CTA across the website points here.

Current:

Google Play

Future:

App Store

---

/features

Overview

Sub-pages:

- Due Dates
- Interest
- Reminders
- Personal Ledger
- Multi Currency
- Repayments

---

/how-it-works

Product walkthrough.

---

/blog

Educational content.

---

/help

Support documentation.

---

/faq

Frequently asked questions.

---

/about

Story behind LenDen Notes.

---

/contact

Support.

---

/privacy-policy

---

/terms

---

# Homepage Strategy

Homepage has one job.

Convert visitors into app users.

Sections:

1. Hero
2. Download CTA
3. Problem
4. Solution
5. Screenshots
6. Features
7. How It Works
8. Privacy
9. FAQ
10. Latest Articles
11. Final CTA

---

# Download Strategy

Never scatter Play Store links throughout the site.

Every button links to:

```
/download
```

That page decides where users go.

Advantages:

- Android today
- iOS tomorrow
- Web app later

Only one page changes.

---

# Content Strategy

Content supports the product.

Not the opposite.

Primary categories:

- Money Tracking
- Lending
- Borrowing
- Personal Finance
- Productivity
- App Guides

---

# Blog Philosophy

Every article should answer one real question.

Examples:

How to track money lent to friends

How to remember who owes you money

Why WhatsApp is a poor debt tracker

How to record repayments

How to calculate informal interest

---

# Help Center Philosophy

Help articles should be:

- Simple
- Short
- Searchable
- Screenshot-based

Purpose:

Reduce support.

---

# SEO Strategy

Primary search intent:

- Track money lent
- Borrowed money tracker
- Personal debt tracker
- Loan record app
- Due date reminder

Every page should include:

- Title
- Meta description
- Canonical URL
- Open Graph
- Internal links

---

# AI Discovery Strategy

Write for humans first.

Structure for machines second.

Every article should:

- Answer immediately
- Use headings
- Use FAQ
- Explain clearly
- Avoid fluff

Goal:

Become a source AI assistants confidently reference.

---

# Performance Goals

Largest Contentful Paint:

< 2 seconds

JavaScript:

Only when necessary.

Images:

Optimized.

Fonts:

Minimal.

---

# Accessibility

Every page should support:

- Keyboard navigation
- Proper heading hierarchy
- Semantic HTML
- Alt text
- Color contrast

Accessibility is part of quality, not an afterthought.

---

# Design Philosophy

The app is already minimal.

The website should amplify that.

Avoid:

- Heavy animations
- Excessive gradients
- Glassmorphism
- Busy dashboards

Prefer:

- White space
- Excellent typography
- Real screenshots
- Calm colors
- Soft shadows

---

# Brand

Primary Color

```
#0F766E
```

Everything should reinforce trust.

---

# Engineering Principles

Before writing code:

Plan.

Before adding pages:

Design architecture.

Before creating components:

Check for reuse.

Before deploying:

Test locally.

Before ending the day:

Commit.

---

# Development Workflow

Every session follows:

1. Objective
2. Architecture discussion
3. Build
4. Test
5. Commit
6. Push
7. Update DEVLOG

---

# Commit Convention

Examples:

```
feat: add homepage hero

feat: create download page

docs: update architecture

style: refine typography

fix: resolve mobile navigation

refactor: simplify layout structure
```

---

# Roadmap

## Phase 1

Foundation

- Astro
- Folder structure
- Architecture
- Design system

---

## Phase 2

Core Pages

- Homepage
- Features
- Download
- About
- Contact
- Legal

---

## Phase 3

Support

- Help Center
- FAQ

---

## Phase 4

Growth

- Blog
- SEO
- Internal linking

---

## Phase 5

Expansion

- iOS launch
- Newsletter
- Analytics improvements
- Advanced documentation

---

# Guiding Principle

When making architectural decisions, always ask:

> **Will this still make sense if LenDen Notes has one million users and hundreds of pages?**

If the answer is yes, the decision is probably the right one.

---

**End of Document**
