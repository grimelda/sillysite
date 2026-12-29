---
# ============================================================================================
#  ALL THE WORDS ON THE WEBSITE LIVE IN THIS ONE FILE.
#  Edit it on GitHub (the pencil icon), then "Commit changes". The site updates in a minute or two.
#
#  A few rules, because this is YAML:
#  - Indentation (spaces at the start of a line) matters. Keep it as it is. Never use tabs.
#  - A line starting with # is a note for you. Visitors never see it.
#  - Put text in "double quotes" when it contains a colon followed by a space, or starts with
#    a special sign like [ { * & ! | > ' " % @
#  - A dash (-) starts a new item in a list (a menu item, an event, a pop-up).
#  - Text after  |  on the next lines can be several lines long (Markdown works there).
#  - To hide something without deleting it, put  hidden: true  in it.
#  Photos: upload them to assets/uploads on GitHub (Add file > Upload files) and put the path here.
# ============================================================================================
layout: null
permalink: /content-source.txt
sitemap: false

site:
  title: Silly Sound Systems
  description: "Home of silly systems... and the sound system where we give the dancefloor back to the dancers."
  logo: [Silly Sound, Systems]        # the logo breaks between these
  footer: "© Silly Sound Systems · Amsterdam · this website relies on vibe coding (:"
  manifesto: /manifesto/              # the manifesto page (its text is further down, under "manifesto")
  instagram: "https://www.instagram.com/silly.sound.systems/"
  # Email in two halves so spam robots can't read it from the page.
  email_user: dev
  email_domain: sillysystems.org
  # Visitor counts with GoatCounter (no cookies). Put your GoatCounter code here, or leave empty to count nothing.
  goatcounter:

# --------------------------------------------------------------------------------------------
#  MENU. Also the order of the "Next stop" cards at the bottom of each page.
#  url must match the page's address. Colours: yellow, cyan, green, orange, purple, pink.
# --------------------------------------------------------------------------------------------
menu:
  - { label: Home,     url: /,               color: yellow }
  - { label: Projects, url: /projects/,      color: cyan }
  - { label: Agenda,   url: /agenda/,        color: orange }
  - { label: Support,  url: /support/,       color: purple }
  - { label: Merch,    url: /support/merch/, color: pink, wip: true }
  - { label: Contact,  url: /contact/,       color: green }

# --------------------------------------------------------------------------------------------
#  PAGES. title = the big title, bubble = the speech bubble next to it, side = l or r.
# --------------------------------------------------------------------------------------------
home:
  title: Home
  bubble: "Dance around it, not in front of it!"
  color: yellow
  side: r
  manifesto_card: "Manifesto"         # the card that links to the manifesto
  manifesto_link: "Read it"

projects:
  title: Projects
  bubble: "Doing it (y)ourself = doing it ourselves!"
  color: cyan
  side: l
  intro: "The projects of our sound system: the speaker we built, and the open tools we made to tune, measure and control sound. All of it is shared, so you can build on it too."
  try: Try it out now                 # link words
  code: source code
  more: More about it
  # Every project gets its own page at /projects/<slug>/. A new project also needs a small file
  # pages/projects/<slug>.md (copy one of the others and change the slug).
  items:
    - title: TOTEM
      slug: totem
      color: pink
      image: /assets/uploads/26-11-29_X100VI__DSF0338.JPG
      text: "Our first sound system: omnidirectional, so you dance around it, not in front of it."
      bubble: "Dance around it, not in front of it!"
      details: |
        Our first sound system, and still a work in progress. TOTEM is omnidirectional: it sends sound all around, so you dance around it instead of standing in front of it.

        The idea is: we, humans, love to dance around fires and music, gather around each other. TOTEM is a way to bring that to the dance floor.

        We showed the first prototype in October 2026 with an open sound check in our workshop, carried it through Amsterdam at ADEV, and played a night-long downtempo chill-out space with it at Skybox.
    - title: Klankbeeld
      slug: klankbeeld
      color: cyan
      image: "/assets/uploads/Klankbeeld 2026-12-26 16.56.png"
      text: "Watch sound fall like water: a spectrogram, tuner and recorder in your browser."
      bubble: "Watch sound fall like water."
      try: "https://grimelda.github.io/klankbeeld/"
      code: "https://github.com/grimelda/klankbeeld"
      details: |
        Watch sound fall like water. Klankbeeld (Dutch for "sound image") is a spectrogram, tuner and recorder that runs in the browser of a laptop or phone. Everything stays on your device.

        It names the notes it hears, can tune several strings at once, and picks out steady hums and the peaks and dips of a room, which you can then dial into a parametric EQ.

        Straight to the tuner: [sillysystems.org/tuner](/tuner/)
    - title: openPA2
      slug: openpa2
      color: green
      image: "/assets/uploads/Screenshot 2026-12-26 at 16.59.54.png"
      text: "Open control for the dbx DriveRack PA2, in the browser and on Android."
      bubble: "The whole signal chain, opened up."
      try: "https://grimelda.github.io/openPA2/"
      code: "https://github.com/grimelda/openPA2"
      details: |
        An open control app for the dbx DriveRack PA2 loudspeaker processor. It runs in the browser and as an Android app, and reaches the whole signal chain: graphic EQ (you can draw a curve in one stroke), AutoEQ, feedback suppression, sub synth, compressor, delays, crossover with speaker protection, output EQs and limiters, plus meters, the RTA and all 75 presets.

        No hardware at hand? Try the [demo without hardware](https://grimelda.github.io/openPA2/?demo).
    - title: openDSP-4x4
      slug: opendsp-4x4
      color: orange
      image: "/assets/uploads/Screenshot 2026-12-26 at 17.00.57.png"
      text: "Open control for the t.racks DSP 4x4, with nothing to install."
      bubble: "No Windows needed."
      try: "https://grimelda.github.io/opendsp-4x4/"
      code: "https://github.com/grimelda/opendsp-4x4"
      details: |
        Our fork of openDSP-4x4: open-source control software for the t.racks DSP 4x4 Mini Pro and the t.amp DSP 4x4 Amp 4.250, which otherwise only come with Windows editors. It works in desktop Chrome or Edge with nothing to install, and on Android phones and tablets over USB-OTG.

        The aim is to cover everything the original editor does: parametric EQ, crossovers, delays, limiters, gain and mute, routing and presets.

agenda:
  title: Agenda
  bubble: "Where the bass goes next."
  color: orange
  side: l
  upcoming: Coming up
  past: Past events
  none: "Nothing planned yet."
  scroll_hint: "Past events below ↓"
  stamp: Happened!
  rsvp: Details
  recap: Photos
  # day  = what visitors see (write it any way you like: "Aug 12 - 15 2027", "March 2027").
  #        A plain date like "2027-05-01" is shown nicely by itself.
  # date = hidden, YYYY-MM-DD, for the order and for "Coming up" vs "Past". Not needed when day is a plain date.
  # end  = optional last day. link = "Details" while coming up. recap = "Photos" once past.
  events:
    - title: "TOTEM launch: open sound check"
      day: "2026-10-22"
      time: "from 18:00"
      place: Our workshop
      recap: "https://www.instagram.com/p/DewPjhqCE_9/"
      text: |
        The night we revealed our prototype: TOTEM, a work in progress. An omnidirectional sound system you dance around instead of standing in front of.

        We humans love to dance around fires and music, and to watch each other. TOTEM brings that to the dance floor. The sound check in our workshop was open to everybody.
    - title: "ADEV: Amsterdam Danst Ergens Voor"
      day: "2026-10-24"
      time: "from 13:00"
      place: Through the streets of Amsterdam
      recap: "https://www.instagram.com/p/DewPjhqCE_9/"
      text: |
        We paraded TOTEM through town at ADEV, Amsterdam Danst Ergens Voor ("Amsterdam dances for something"): the yearly dancing protest march during ADE, against the commercialisation of the city and for reclaiming Amsterdam's alternative and creative spaces. See [@adev.nu](https://www.instagram.com/adev.nu/).

        On TOTEM: Otro Hombre, Phlo-em and DJ Tombatron.
    - title: Downtempo chill-out at Skybox
      day: "Sat 24 Oct 22:00 to Sun 25 Oct 10:00"
      date: 2026-10-24
      end: 2026-10-25
      place: Skybox
      recap: "https://www.instagram.com/p/DewPjhqCE_9/"
      text: |
        After the parade we brought TOTEM to Skybox and hosted a downtempo chill-out space all night long.

        With Diskman Mink, Phlo-em, Otro Hombre and Tombatron.
    - title: Free Dance Jam
      day: "2026-11-29"
      place: What Is Happening Here gallery
      recap: "https://www.instagram.com/p/DfxBhuPCAC0/"
      text: |
        A free dance jam at the What Is Happening Here gallery, with DJs Zo, Nympho, Bo Dré, Phlo-em and ELEKTROLUX.
    - title: Free Dance Jam
      day: "March 2027, date tba"
      date: 2027-03-01
      place: What Is Happening Here gallery
      link: "https://www.instagram.com/p/DfxBhuPCAC0/"
      text: |
        The next dance jam at WIHH gallery. Date and line-up will follow soon.
    - title: Holding Space
      day: "March 2027, date tba"
      date: 2027-03-01
      place: Amsterdam Noord
      link: /contact/
      text: |
        Holding space is a quiet and conscious gathering about connection and crafting new worlds.
    - title: "Video shoot: IKIGAI + Movement Laboratory"
      day: "2027-03-13"
      place: Location tba
      link: "https://www.instagram.com/p/DT2SkmEjGga/"
      text: |
        We return to [Movement Laboratory](https://www.instagram.com/movement.laboratory/), the group we performed IKIGAI with, for a video shoot about dancers reclaiming the dancefloor.

        About IKIGAI: a live composition in which 13 dancers create a piece in real time. No pre-written scores or agreements, and the dancers don't know the music in advance. Everything you see is improvised, and it only happens once.
    - title: Landjuweel 2027
      day: "Aug 12 - 15 2027"
      date: 2027-08-12
      end: 2027-08-15
      place: Ruigoord
      link: /contact/
      text: |
        Silly Sound Systems will be part of an important gathering in the huge world of the tiny kaboutertjes. Find us in the Kaboutergarden next to kabouterhuys at Landjuweel 2027.

support:
  title: Support
  bubble: "Keep the bass rolling for the ones who need it."
  color: purple
  side: r
  kofi:
    title: Ko-fi
    color: cyan
    open: Donate right here
    embed: "https://ko-fi.com/sillysystems/?hidefeed=true&widget=true&embed=true&preview=true"
    link: "https://ko-fi.com/sillysystems"
    text: "If you want to support us financially, you can do that through Ko-fi. It goes to repairs, transport, power and building TOTEM."
  lebanon_card: Lebanon              # the card that leads to the Lebanon page
  lebanon_text: "Friends of ours are organising food, blankets and warm meals to families forced from their homes in Lebanon. Please support their fundraiser [on donorbox](https://donorbox.org/help-displaced-families-in-lebanon)"
  merch_card: Merch
  merch_text: "There's no merch for sale yet. We're dreaming up stickers, totes and shirts, and we'd love to hear your ideas."
  merch_link: "Share your merch ideas"

# The Lebanon page. No pop-ups here: it is about a crisis.
lebanon:
  title: Lebanon
  bubble: "Food, blankets and a warm meal for families forced from their homes."
  color: green
  side: r
  callouts: false
  text: |
    This is not our fundraiser. We're pointing the way to it, because we know the people behind it and trust that the help goes directly to those who need it.

    Our friend Tania, with Mira, Yasmine and Cherri (Aid for Lebanon by the Shoukair family), runs "Help forcefully displaced families in Lebanon" on Donorbox. More than a million people in Lebanon have been forced to leave their homes. The group buys food parcels, warm meals, blankets, mattresses and hygiene products and hands them out to displaced families.
  give: Go to their fundraiser on Donorbox
  link: "https://donorbox.org/help-displaced-families-in-lebanon"

merch:
  title: Merch
  bubble: "Nothing for sale yet. Ideas welcome!"
  color: pink
  side: l
  back: "Support | /support/"         # the "back to" link at the bottom
  form_title: "Share your merch ideas : )"
  form_text: "We're dreaming up stickers, totes and shirts, and nothing is for sale yet. What would you like to wear or stick? Tell us, and maybe we make it together."
  label_message: Your idea
  send: Send your idea
  prefix: "[Merch idea] "             # each idea starts with this in Google Forms

contact:
  title: Contact
  bubble: "Got an idea? Let's do it, together!"
  color: green
  side: l
  form_title: Write to us
  find_us_title: Find us
  find_us: |
    email: dev &lt;at&gt; sillysystems &lt;dot&gt; org

    phone: check us on [Instagram](https://www.instagram.com/silly.sound.systems/)

    Based in Amsterdam.

    You can also follow Date's software projects at [grimelda.github.io](https://grimelda.github.io)

# --------------------------------------------------------------------------------------------
#  MANIFESTO (sillysystems.org/manifesto/). Every visit it is cut and pasted a little differently.
#  Put **two stars** around words that should jump out: they get a random collage look each time.
#  Other words are picked by chance too. A blank line starts a new paragraph.
# --------------------------------------------------------------------------------------------
manifesto:
  title: Manifesto
  bubble: "Read it out loud!"
  color: pink
  side: r
  callouts: false
  sections:
    - title: Silliness is stronger than the systems
      text: |
        These systems that surround us, that form us, that contain us... are **powerless in the face of silliness**. They crumble as soon as we let go of our belief in them and instead **trust those around us**. If we trust in silliness, at least we will **have fun** along the way.
    - title: Everyone aboard
      text: |
        Come join us aboard this **arc of silliness**. You are welcome if you... **want to?**

        Dance jams, parades, chill-out spaces, holding space, video shoots with dancers: we make gatherings where people can **move freely**, connect and **craft new worlds**.
    - title: Standing with
      text: |
        We support events that **challenge injustice**, and we stand with people in crisis. When we give, we give **directly**, through people we know, to people who need it. If you find alignment with this, **please reach out**.
    - title: D.I.WHY x Do It Yourself x doing it ourselves
      text: |
        Alone we are powerless, **together we can fly :)**

        We build our sound how we want it, and we **share our tools openly** so anyone can rebuild, change and improve them. TOTEM, Klankbeeld, openPA2 and our openDSP fork are **open source**. If you have an idea, **let's do it**.

        If we keep asking **why**, maybe we can eventually **cut through all the bullshit**. Why did speakers look the same? Why build it this way? **Why build it at all?** Think first... **or not?**
    - title: Dance around it, not in front of it
      text: |
        Our minds weave stories, trying to make sense of the world. But **sense makes no cents**. Thoughts are fleeting and fallible. **Our bodies cannot lie.** So we speak in body language: **we dance to speak our truths**.

        We humans love to dance **around fires and music**, and to gather around each other. TOTEM, our first sound system, is **omnidirectional**: it sends sound all around, so you dance around it instead of standing in front of it.

        We believe it **breaks the broken dance floor**. No stage, no front row, no passive recipients of a spectacle. **Give the dancefloor back to the dancers**, and let the music bring us together.

# --------------------------------------------------------------------------------------------
#  THE FORM (contact and merch ideas). It sends to our Google Form; answers are under Responses there.
#  The entry numbers come from Google Forms: ⋮ > Get pre-filled link > fill in > Get link > the numbers after "entry.".
# --------------------------------------------------------------------------------------------
form:
  google_form: "https://docs.google.com/forms/d/e/1FAIpQLScCwGPVEvR-zluYUhyApuGTQAd2N8u8uMgu3zKiSkI-bWfPgg/viewform"
  entry_name: 2044785710
  entry_email: 294914965
  entry_message: 114145072
  label_name: Your name
  label_email: Your email
  label_message: Your message
  send: Send
  thanks: "Sent! We will be in touch."
  error: "That didn't go through. Please try again later, or write to us by email."

# --------------------------------------------------------------------------------------------
#  POP-UPS ("dubs"). bubbles = speech bubbles, bursts = starbursts (one or two words).
#  For a song, put the artist after " — " (space, long dash, space): it shows small underneath.
# --------------------------------------------------------------------------------------------
callouts:
  bubbles:
    - "Free your mind... and your ass will follow! — Funkadelic"
    - "One nation under a groove! — Funkadelic"
    - "Give up the funk! — Parliament"
    - "The revolution will not be televised. — Gil Scott-Heron"
    - "Move on up! — Curtis Mayfield"
    - "People get ready. — The Impressions"
    - "What's going on? — Marvin Gaye"
    - "A change is gonna come. — Sam Cooke"
    - "Get up, stand up! — Bob Marley & The Wailers"
    - "Get up, get into it, get involved! — James Brown"
    - "Everyday people! — Sly & the Family Stone"
    - "Dance to the music! — Sly & the Family Stone"
    - "Water no get enemy. — Fela Kuti"
    - "I'll take you there. — The Staple Singers"
    - "Ain't got no, I got life! — Nina Simone"
    - "Promised land! — Joe Smooth"
    - "Can you feel it? — Mr. Fingers"
    - "Strings of life! — Rhythim Is Rhythim"
    - "Good life! — Inner City"
    - "No UFO's! — Model 500"
    - "Dance around it, not in front of it!"
    - "Doing it (y)ourself = doing it ourselves."
    - "Give the dancefloor back to the dancers!"
    - "Old systems crumble. Silly ones remain."
    - "They can't contain silliness."
    - "Trust the people around you."
    - "Dignity! Sovereignty! Bass!"
    - "Don't take the oppressors seriously. Take the groove seriously."
    - "Reclaim the dancefloor!"
    - "Is this weird? Good."
    - "How do you turn this thing on?"
    - "Think first... or not?"
    - "Everything you see is improvised."
    - "Anyone is welcome. Of course."
    - "We make stuff... together!"
    - "n'importequoi"
    - "(:"
  bursts: [D.I.WHY?, DIY=DIO, Boom!, Wub!, Bass!, Funk!, Groove!, Dance!, Reclaim!, Silly!, Free!, Riot!, Pow!, Zing!, Skkrtt!]
---
