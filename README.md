# LastMile Rescue — Project Created by KATHIR

Donors publish surplus goods, NGOs post urgent needs, transporters offer spare
space on trips they already drive. AI matching pairs them with the smallest
detour, verified by QR handover codes. 10-colour design, heavy animation,
working live map, rewards, Tamil voice, Tanglish AI assistant.

## How to run (VS Code, no npm)

1. Extract `LastMile_Rescue.zip`.
2. Open the inner **`lastmile-rescue`** folder in VS Code
   (File → Open Folder → select `lastmile-rescue`).
3. Open **`index.html`**.
4. Click **Go Live** (Live Server extension) at the bottom-right of VS Code.
5. No terminal, no `npm install` — plain HTML/CSS/JavaScript.
6. If an old design shows, press **Ctrl + Shift + R** for a hard refresh.

## Portal PINs

| Portal | Account | PIN |
|---|---|---|
| Donor | KATHIR | 4747 |
| Donor | Priya Sharma | 1111 |
| NGO | Kavitha (Helping Hands NGO) | 3333 |
| Transporter | Selvam Murugan | 6666 |
| Command HQ (Admin) | Command HQ | 0000 |

Wrong PIN is rejected. Each portal sees the same shared data in this browser.

## Features

- PIN login portals: Donor / NGO / Transporter / Command HQ
- Publish donations with photo preview + AI matching score and detour estimate
- NGO requests, transporter trips with spare-space booking
- Convoys with double-accept (NGO + transporter), QR handover slip,
  pickup/delivery code verification, points on delivery
- Working interactive map: animated routes, moving convoy, clickable pins
  with popups, zoom in/out/reset, drag to pan, legend
- Rewards: points, badges, redeem catalog with stock, deduction, history
- Alerts with WhatsApp copy, Tamil girl voice (ta-IN), Tanglish AI assistant
- Tamil/English heading toggle, impact charts, CSV export, leaderboard
- Emergency mode, presentation mode, performance mode, search/filter
- Full sample data loads on first open — no empty lists

Demo flow: login as KATHIR (4747) → Donations → publish → see AI matches.
Convoys tab → QR Handover Slip shows the code → type it in Verify Code.
Rewards tab → redeem with points.

## Honest note

This is a front-end demo: all data saves in **one browser's localStorage**.
Real multi-user use across phones, live GPS tracking, and automatic
SMS/WhatsApp/email sending need a backend (e.g. Supabase/Firebase) and
provider keys. Change the demo PINs before any real deployment.

Project Created by **KATHIR**.
