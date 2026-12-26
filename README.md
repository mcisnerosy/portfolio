# Marcos Cisneros Portfolio

Personal site for Marcos Cisneros, Computer Engineering senior at Notre Dame (Class of 2027). The home page is laid out like a resume so a recruiter can find everything in one place.

**Live site:** https://marcoscisneros.vercel.app

## Stack

- [Next.js 16](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- Deployed on [Vercel](https://vercel.com)

## Local Development

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Project Structure

```
app/
  page.tsx                # Home page
  globals.css             # All styling for the home page and shared parts
components/
  Nav.tsx                 # Header, marks the current section
  Footer.tsx
  Icon.tsx                # Contact icons
  iso.tsx                 # Shared helpers for the 3D drawings
  ScribbleName.tsx        # Name that draws itself in marker when the page opens
  Sketch.tsx              # Small drawing for each project
  Clip.tsx                # Looping screen recording for a project
data/
  profile.json            # Summary, contact links, quick facts
  experience.json         # Jobs, most recent first
  projects.json           # Projects, in the order they show
  background.json         # Skills, coursework, awards, activities
public/
  clips/                  # One .mp4 and one .webp still per clip
  resume.pdf              # Replace this file to update the resume
```

## Updating Content

Edit the files in `data/`, no code changes needed. Each project takes a list of `links` (can be empty) and an `id` that matches a drawing in `components/Sketch.tsx`.

To give a project a clip, add `public/clips/<id>.mp4` and `<id>.webp`, then a `clip` entry with a label, width, and height.
