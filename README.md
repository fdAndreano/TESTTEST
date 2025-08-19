# KosRequest — Business Card Website

Lighting automation using Helvar equipment in Yerevan, Armenia.

## Structure

- `index.html`: Main single‑page site with sections: About, Services, Projects, Contacts
- `styles.css`: Light, modern design in white/gray/blue palette; responsive
- `script.js`: Mobile navigation and smooth scrolling

## Run locally

Open `index.html` directly in a browser, or serve the folder with a static server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Customize

- Update contacts (phone/WhatsApp/email/Telegram) in `index.html` under the Contacts section
- Replace project descriptions and add real photos (set them as backgrounds on `.project-thumb` or insert `<img>` tags)
- Edit map iframe location for your exact address
- A placeholder Blog link is included; connect any static site generator later if needed

