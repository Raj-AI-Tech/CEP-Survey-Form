# PROJECT: Premium Public Survey Website – Community Engagement Project

Act as a senior full-stack developer, UI/UX designer and software architect.

I want you to build a complete, premium-quality, responsive survey website for my Semester 4 Community Engagement Project (CEP).

This must NOT look like a regular Google Form, a generic HTML form, or a basic college assignment website.

I want an experience that feels like a professionally designed digital product, with beautiful visual design, smooth interactions, excellent typography, thoughtful animations and a highly polished user experience.

The website will collect survey responses from the public and silently submit them to my existing Google Form.

IMPORTANT: Google Forms must be used as the backend response collection system. Visitors should never have to open Google Forms themselves.

---

# 1. PROJECT INFORMATION

Project title:

Public Awareness & Usage of Websites for Local Small Businesses

Project description:

This survey aims to understand people's preferences, online shopping habits and opinions regarding websites for local small businesses. The responses will be used for academic purposes only.

Purpose:
- Understand how people discover local businesses.
- Understand people's online shopping and searching habits.
- Learn whether people think local businesses need websites.
- Identify the website features people find useful.
- Understand the potential impact of websites on small business growth.

Target audience: General public, including students, working professionals, business owners and other customers.

Estimated completion time: 2–3 minutes.

---

# 2. DESIGN DIRECTION

Create a modern, premium, editorial-style survey experience.

Visual inspiration:
- Linear
- Stripe
- Framer
- Notion
- Apple product websites
- Premium SaaS onboarding experiences

Do not copy these websites. Use them as design-quality references.

Design characteristics:
- Minimal, sophisticated interface.
- Excellent typography and spacing.
- Soft neutral background.
- Deep charcoal text.
- One distinctive accent color.
- Subtle gradients and elegant shadows.
- Beautiful question cards.
- Smooth transitions between questions.
- Carefully designed buttons and interactive options.
- Professional mobile-first responsive design.

Avoid:
- Generic Bootstrap layouts.
- Default HTML radio buttons.
- Excessive gradients.
- Too many colors.
- Unnecessary illustrations.
- Cluttered layouts.
- Cheap-looking animations.
- AI-generated-looking design patterns.

The final result should look like an actual startup-quality survey product.

---

# 3. WEBSITE STRUCTURE

Create the following experience.

## A. Landing / Welcome Screen

The first screen should introduce the survey.

Include:

Small label:
COMMUNITY ENGAGEMENT PROJECT | SEMESTER 4

Main heading:
How Do You Discover Local Businesses?

Supporting text:
We're exploring how people find, evaluate and interact with local small businesses in an increasingly digital world.

Display three small information indicators:
- 15 Questions
- 2–3 Minutes
- Anonymous Survey

Primary CTA:
Start Survey →

Also include:
- A subtle animated background.
- Elegant visual elements representing local shops, digital discovery and connectivity.
- Academic-purpose disclaimer.
- A professional footer.

The welcome screen should create a strong first impression.

## B. Survey Experience

This is the most important section.

Do NOT display all 15 questions on one long page.

Create a one-question-at-a-time survey interface.

Each question should appear in a beautifully designed central card.

Layout:
- Top progress indicator.
- Current question number, e.g. 01 / 15.
- Progress percentage.
- Main question heading.
- Supporting instruction where appropriate.
- Interactive answer options.
- Previous and Continue buttons.

When a user selects an answer:
- Highlight the selected option.
- Use a smooth selection animation.
- Provide clear visual feedback.
- Allow the user to change their answer.

For single-choice questions, allow one selection.

For multiple-choice questions, allow multiple selections.

Do not automatically advance immediately after a selection. Let users review their choice and click Continue.

Add keyboard accessibility:
- Arrow keys where appropriate.
- Enter to continue.
- Tab navigation.

On mobile:
- Use large touch-friendly answer cards.
- Keep navigation buttons easy to reach.
- Avoid horizontal scrolling.

## C. Completion Screen

After successful submission, show a beautiful completion screen.

Heading:
Thank You for Your Contribution!

Description:
Your response has been successfully recorded. Your feedback will help us understand how digital platforms can support local small businesses.

Include:
- Animated success indicator.
- Survey completion message.
- A button to return to the homepage.
- A subtle closing animation.

Never show a success screen before the submission has actually been accepted by Google Forms.

---

# 4. COMPLETE SURVEY QUESTIONS

Implement all 15 questions below in exactly this order.

All questions must be required.

Question 1 – Single choice

What is your age group?

Options:
- Below 18
- 18–25
- 26–35
- 36–50
- Above 50

Question 2 – Single choice

What is your occupation?

Options:
- Student
- Working Professional
- Business Owner
- Homemaker
- Other

Question 3 – Single choice

How often do you purchase from local small businesses?

Options:
- Daily
- Weekly
- Monthly
- Rarely

Question 4 – Single choice

How do you usually discover local businesses?

Options:
- Friends and Family
- Google Search
- Social Media
- Walking around / Visiting shops
- Other

Question 5 – Single choice

Do you search online before visiting a local shop?

Options:
- Yes
- No
- Sometimes

Question 6 – Single choice

Have you ever visited a local business's website?

Options:
- Yes
- No
- Not sure

Question 7 – Single choice

Do you think local small businesses need their own websites?

Options:
- Yes
- No
- Maybe

Question 8 – Multiple choice

What information would you like to find on a local business website?

Options:
- Products and Services
- Price List
- Business Address and Location
- Contact Details
- Photos and Reviews

Question 9 – Single choice

Would you prefer checking products and services online before visiting a shop?

Options:
- Yes
- No
- Depends on the business

Question 10 – Single choice

How important is it for a local business to have an online presence?

Options:
- Very Important
- Important
- Not Important
- Not Sure

Question 11 – Single choice

Would a website make you more confident about a local business?

Options:
- Yes
- No
- Maybe

Question 12 – Multiple choice

Which features would you find most useful on a local business website?

Options:
- WhatsApp Contact
- Product Catalogue
- Online Booking
- Customer Reviews
- Online Ordering
- Google Maps Location

Question 13 – Single choice

Would you use a website to discover new businesses in your area?

Options:
- Yes
- No
- Maybe

Question 14 – Single choice

What problems do you face when searching for local businesses online?

Options:
- Incorrect Information
- No Website Available
- No Product or Service Details
- Difficulty Finding Contact Information
- No Problems

Question 15 – Single choice

Do you think creating websites for local small businesses can help them grow?

Options:
- Yes
- No
- Maybe

---

# 5. GOOGLE FORMS BACKEND INTEGRATION

This is a critical requirement.

Use the following existing Google Form submission endpoint:

https://docs.google.com/forms/d/e/1FAIpQLScV1laVwyKP7nUp4gMeWOUeewR17mH8jt5yuCLAnywwa-8QbQ/formResponse

Map every question to its corresponding entry ID.

IMPORTANT: These IDs are in the exact same order as the 15 questions above.

1. entry.1974752641
2. entry.319104841
3. entry.1617793512
4. entry.796745716
5. entry.1338028748
6. entry.1458941959
7. entry.1784042094
8. entry.73306370
9. entry.641693160
10. entry.2077012673
11. entry.525883882
12. entry.1521718123
13. entry.1582313350
14. entry.935411140
15. entry.885644955

Implementation requirements:

1. Create a clean, centralized question-to-entry-ID mapping.
2. Use FormData to construct the submission payload.
3. Send responses to the Google Forms formResponse endpoint.
4. For questions 8 and 12, correctly submit multiple selected values using the same entry ID with repeated form fields.
5. Ensure every selected option matches the exact Google Form option text.
6. Validate all required answers before submission.
7. Prevent duplicate submissions caused by repeated clicks.
8. Show a loading state while submitting.
9. Handle network failures gracefully.
10. Never expose the Google Form editor URL or redirect users to Google Forms.
11. Never display a fake success message.

IMPORTANT TECHNICAL LIMITATION:

Google Forms may not expose a readable submission response to cross-origin browser requests. If using fetch with mode: "no-cors", the browser cannot confirm whether Google accepted the submission.

Do not pretend that an opaque response proves successful submission.

Implement a reliable verification strategy. If the direct browser approach cannot verify acceptance, investigate an appropriate backend or Google Apps Script integration before claiming the response is recorded.

Do not ask visitors to sign into Google.

Do not collect unnecessary personal information.

---

# 6. USER EXPERIENCE DETAILS

Implement:

- Smooth question-to-question transitions.
- Animated progress bar.
- Selected-answer highlighting.
- Previous-question navigation.
- Answer persistence when navigating backwards.
- Responsive mobile and desktop layouts.
- Loading indicator.
- Submission error state.
- Successful completion state.
- Accessible labels and keyboard navigation.
- Reduced-motion support.
- Proper focus management when questions change.

The website should remain fast and lightweight.

---

# 7. TECHNICAL REQUIREMENTS

First inspect the existing project structure and identify its framework, dependencies and current implementation.

Do not blindly replace existing files.

Reuse the existing framework and conventions.

If it is a new project, choose an appropriate modern stack.

Keep:
- Components reusable.
- Question data centralized.
- Google Forms mapping separate from UI components.
- Submission logic separate from presentation.
- Code clean and maintainable.

Do not add unnecessary dependencies.

Do not use mock submission data in production.

Do not leave placeholder buttons or incomplete functionality.

---

# 8. TESTING AND FINAL QUALITY CHECK

Before declaring completion:

1. Test all 15 questions.
2. Test single-choice selections.
3. Test multiple-choice questions 8 and 12.
4. Test previous/next navigation.
5. Test validation.
6. Test mobile responsiveness.
7. Test submission behavior.
8. Verify that a real test response appears in the Google Form Responses section, using a clearly identified test response.
9. Confirm that no question is mapped to the wrong entry ID.
10. Confirm that visitors never see the Google Forms interface.

If a submission fails, debug it rather than hiding the error.

Do not delete or overwrite existing project files unnecessarily.

---

# FINAL EXPECTATION

I want a complete, polished, professional survey website that I can confidently present as part of my Semester 4 Community Engagement Project.

It should feel like a real digital product, not a college assignment template.

Prioritize design quality, usability, reliability and actual working Google Forms integration.

Build the complete experience, test it, and report exactly what works and what still needs configuration.