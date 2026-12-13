# Praneeth N | AI/ML Engineer Portfolio

Personal portfolio for Praneeth N, an AI/ML Engineer focused on agentic AI, LLM workflows, RAG pipelines, and production-grade backend systems.

## Highlights

- Grouped skills and day-to-day tasks across AI, machine learning, backend engineering, and cloud delivery.
- Subtle neural-network background built with Three.js and React Three Fiber.
- Anchor navigation, section reveals, and reduced-motion support.
- Contact form powered by React Hook Form and the Resend API.

## Tech Stack

- Next.js 15 with the App Router and TypeScript
- React 19
- Tailwind CSS 4
- Framer Motion
- Three.js and React Three Fiber
- Lucide React icons

## Getting Started

### Requirements

- Node.js 20 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Contact Form Configuration

The contact endpoint uses Resend. Create a `.env.local` file in the project root for production email delivery:

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_FROM_EMAIL=portfolio@your-verified-domain.example
CONTACT_EMAIL=your_destination_email
```

Set a sender from your verified domain. If email delivery is unavailable, the form directs visitors to the email link.

## Resume Link

The hero and navigation use the Google Drive résumé link in the site configuration.
Set `NEXT_PUBLIC_RESUME_URL` to override it. To serve a local PDF, place it at
`public/resume.pdf` and set the variable to `/resume.pdf`.

## Available Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run start    # Start the production server
npm run lint     # Run the configured lint command
```

## Project Structure

```text
src/
	app/                 App Router pages, global styles, and API routes
	components/
		animations/        Reusable reveal animations
		layout/             Navbar, footer, cursor, loading, and scroll UI
		sections/           Portfolio content sections
		three/              Three.js neural background
		ui/                 Shared buttons, badges, and visual effects
	hooks/               Client-side motion and scroll hooks
	lib/                 Site constants, utilities, and portfolio data
	types/               Shared TypeScript types
```

## Deployment

Build the application locally with:

```bash
npm run build
npm run start
```

The project can be deployed to any platform that supports Next.js, including Vercel. Add the Resend environment variables in the deployment provider before enabling the contact form.

## Author

**Praneeth N** - AI/ML Engineer, Hyderabad, India

- [GitHub](https://github.com/N-Praneeth-Reddy)
- [LinkedIn](https://www.linkedin.com/in/praneeth-r-936bb3262/)
