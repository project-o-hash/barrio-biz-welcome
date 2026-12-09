# Barrio Biz Welcome

Build a sleek, modern SaaS web application called "OmniCrew AI" designed for US local small business owners.



1. Landing Page:

- Clean dark/modern tech aesthetic with a hero section: "Your 24/7 Bilingual AI Employee & Instant Website Builder".

- Pricing comparison section with two plans:

  * Basic Plan ($99/mo): Instant AI-generated custom business website.

  * All-in-One Premium Plan ($1,099/mo): Custom website + 24/7 English & Spanish AI Receptionist + Automated Email Booking Confirmation.

- "Try Demo Generator" button that scrolls to or opens the interactive generator dashboard.



2. Interactive AI Website Generator Dashboard:

- Allow the user to select a Plan Mode toggle: "Basic ($99)" vs "Premium ($1,099)".

- Input fields for:

  * Business Name (e.g., "Austin Rapid Plumbing")

  * Industry / Service Type (e.g., "24/7 Emergency Plumbing & Pipe Repair")

  * Staff Names (comma-separated, e.g., "Mike, Carlos, Sarah")

  * Customer Reviews (paste 2-3 reviews)

  * Photo URLs or Image Upload (for shop/team photos)

  * Owner Email (for booking notifications)

- When clicking "Generate Live Website":

  * Generate a clean, high-converting local business website preview right on the screen featuring the business name, services, staff section, reviews showcase, and photo gallery.

  * If "Premium ($1,099)" is selected, automatically inject this Dify AI Chatbot widget script into the generated page preview AND add a "Simulate Booking Email" button:

[<script>

 window.difyChatbotConfig = {

  token: '0xDPowF89VsLiF9B',

  baseUrl: 'https://udify.app',

  inputs: {

    // You can define the inputs from the Start node here

    // key is the variable name

    // e.g.

    // name: "NAME"

  },

  systemVariables: {

    // user_id: 'YOU CAN DEFINE USER ID HERE',

    // conversation_id: 'YOU CAN DEFINE CONVERSATION ID HERE, IT MUST BE A VALID UUID',

  },

  userVariables: {

    // avatar_url: 'YOU CAN DEFINE USER AVATAR URL HERE',

    // name: 'YOU CAN DEFINE USER NAME HERE',

  },

 }

</script>

<script

 src="https://udify.app/embed.min.js"

 id="0xDPowF89VsLiF9B"

 defer>

</script>

<style>

  #dify-chatbot-bubble-button {

    background-color: #1C64F2 !important;

  }

  #dify-chatbot-bubble-window {

    width: 24rem !important;

    height: 40rem !important;

  }

</style>]

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://barrio-biz-welcome.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/eabe136c-96b3-45f6-839a-dbe0dc46a0c0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
