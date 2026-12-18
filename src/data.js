import readers from "./readers.json" with { type: "json" };
/* Portfolio content. This is the main file to edit for words, projects, posts and edits.
   Media paths ("assets/...") point into the public/assets folder.
   The welcome page and navigation live in Portfolio.jsx and App.jsx. */

export const PROFILE = {
  name: "Emmanuel Mensah",
  initials: "em",
  role: "Software engineer in training · AI agents · full stack · robotics",
  school: "Brunel University London",
  tagline: "I wrote my first game in C++ on a PC I put together from spare parts in Accra.",
  bio: "Computer Science (Software Engineering) student at Brunel University London. Born in the UK, grew up in Accra, learned C++ in Dev-C++ at a summer school and built my first PC from other people's leftovers.",
  footerBio: "Emmanuel Mensah’s projects, stories and anime edits as rutovfx.",
  location: "London, UK",
  status: "open to placements", // the little green badge on Home. Change or set to "" to hide it
  github: "mannycodes20",
  repo: "mannycodes20/Portfolio-Website", // this site's own repo, used for "Edit on GitHub" links
  youtube: "https://www.youtube.com/@rutovisualfx",
  tiktok: "https://www.tiktok.com/@rutovfx",
  handle: "@rutovfx",
  spotify: "https://open.spotify.com/playlist/2RkKEXDQDRwMessIsC7rpp",
  instagram: "https://www.instagram.com/rutovfx/",
  linkedin: "https://www.linkedin.com/in/emmanuelmensah20/",
  email: "emmanuel_mensah22@yahoo.com",
  cv: "", // put your CV at public/assets/cv.pdf, then set this to "assets/cv.pdf"
  // Your live address. Used in the RSS feed. On Vercel this is filled in automatically if left empty.
  site: "",
  // Newsletter: make a free account at buttondown.com and put your username here, e.g. "emmanuel".
  // Until then the footer shows "Follow via RSS" instead of the email box.
  buttondown: "",
};

/* Guestbook + post comments, stored in GitHub Discussions (free, no database).
   One-time setup (5 minutes):
     1. On GitHub: repo Settings → General → Features → tick "Discussions".
     2. Install the giscus app: https://github.com/apps/giscus (choose this repo).
     3. Open https://giscus.app, type your repo, pick a category (make one called "Guestbook"),
        then copy data-repo-id and data-category-id into repoId and categoryId below. */
export const GISCUS = {
  repo: "mannycodes20/Portfolio-Website",
  repoId: "",
  category: "Guestbook",
  categoryId: "",
};

/* What I'm working on right now (Home page). Keep it to 3 or 4. */
export const NOW = [
  {
    icon: "robot",
    title: "Agents that recover from their own mistakes",
    text: "Making my Gemini computer-use agent notice when a click went wrong in FreeCAD and try again instead of crashing.",
    link: "#project-general-computer-use-agent",
  },
  {
    icon: "drone",
    title: "Navigating without GPS",
    text: "A Python pipeline that turns LiDAR mapping data into something a drone can steer by.",
    link: "#project-lidar-drone-navigation",
  },
  {
    icon: "school",
    title: "Software Engineering at Brunel",
    text: "Java, robotics and team projects. Last term: A+ on robotics coursework, A* for code quality.",
    link: "#about",
  },
  {
    icon: "terminal-2",
    title: "This website",
    text: "React and Vite, with an RSS feed, a nightly GitHub sync and a guestbook. All of it is open source.",
    link: "https://github.com/mannycodes20/Portfolio-Website",
  },
];

/* Tech stack (Home page). Group name, then the tools. */
export const STACK = [
  {
    group: "Languages",
    icon: "code",
    items: ["Java", "Python", "C#", "TypeScript", "JavaScript", "C++", "SQL", "HTML/CSS"],
  },
  {
    group: "Web and backend",
    icon: "server-2",
    items: ["React", "Node.js", "Express", "Prisma", "SQLite", "Zod", "Vite", "Leaflet"],
  },
  {
    group: "AI and automation",
    icon: "brain",
    items: ["Gemini API", "Computer Use", "Playwright", "Real-ESRGAN", "Multi-agent planning"],
  },
  {
    group: "Desktop and systems",
    icon: "device-desktop",
    items: [".NET / WPF", "FFmpeg", "Linux", "xdotool", "Maven", "JUnit"],
  },
  {
    group: "Hardware",
    icon: "cpu",
    items: ["Raspberry Pi", "SwiftBot", "PC building and repair", "LiDAR data"],
  },
  {
    group: "Creative",
    icon: "brush",
    items: ["After Effects", "Blender", "Motion design", "3D modelling"],
  },
];

/* About page */
export const ABOUT = {
  title: "About me",
  lead: [
    "I'm Emmanuel Mensah, a Computer Science (Software Engineering) student at Brunel University London. I build full-stack web apps, AI agents that can operate a computer by themselves, and robots that have to cope with real floors and draining batteries. I also edit anime as rutovfx, which is how I ended up writing my own AI video upscaler.",
    "I grew up in Accra, Ghana, where internet was a luxury and my school didn't teach computer science. I learned anyway. I learned C++ in Dev-C++ at a summer school, web development from my father at 14, and PC hardware from YouTube videos I had to ration my data for. My first computer was built from other people's leftovers. In 2022, at 17, I came back to the UK, where I was born, with no GCSEs. I took them in seven months, earned a D*DD in BTEC Computer Science and Games Development, and got a place at Brunel.",
    "Technically, I work across the stack. I use Java for robotics and coursework, and Python for agents and data pipelines. I write C# and WPF for desktop tools, TypeScript and React for the web, and Node.js, Express and Prisma for APIs. Real projects have taught me FFmpeg, Playwright, GitHub Actions and the Gemini API. Every project has a full write-up on the Projects page, and the code is on my GitHub.",
  ],
  approach: `// how I work, from a black screen in Accra to Brunel
const me = { curiosity: Infinity, feelsLikeIKnowEnough: false };

while (!me.feelsLikeIKnowEnough) {
  const result = build(somethingNew);   // even if it breaks
  listen(result.feedback);              // criticism too, nobody's perfect
  changeOneThing();                     // one part at a time
  me.feelsLikeIKnowEnough = false;      // there's always more to learn
}

// failure isn't the crash. failure is when you stop trying.`,
  story: [
    {
      label: "Accra, Ghana",
      title: "Growing up in Accra",
      image: "assets/img/accra.jpg",
      alt: "The Accra skyline",
      text: [
        "I was born in the UK, but I grew up in Ghana. My mum was still finding her feet in the UK when I was born. She made the difficult decision to send me to Accra, where my grandma raised me.",
        "IT was my favourite subject. I came top of my class in it every year, from primary school right through to the end of secondary school. The one subject I really wanted to take, computer science, wasn’t offered at my school. I ended up studying Business and going to IT classes part time.",
        "At home we didn’t have Wi-Fi, so I had to think twice before watching anything on YouTube. If I spent my data on a video about PC hardware, that left me less for the tutorials I was following to build my first app.",
      ],
    },
    {
      label: "Accra, Ghana",
      title: "My first PC",
      image: "assets/img/pc-case.jpg",
      alt: "An open desktop computer case with its parts showing",
      text: [
        "When a friend’s family replaced a computer, I’d ask what they were doing with the old one. We couldn’t afford to buy a PC, so I started bringing home the ones people were happy to give away.",
        "I didn’t even know what a motherboard was at the time. I’d open up each case and try to work out what I could use. Most of the computers didn’t turn on, but between them I found enough working parts to put one together.",
        "I still remember the specs. A Pentium processor, 2 GB of DDR2 RAM and a 500 GB hard drive.",
      ],
    },
    {
      label: "Accra, Ghana",
      title: "The first game I wrote",
      image: "assets/img/devcpp.jpg",
      alt: "A Hello World program open in the Dev-C++ editor",
      text: [
        "I learnt C++ at a summer programme at Happy Kids School. We used Dev-C++, and that’s where I first got my head around variables, loops and conditions. My dad also taught me a bit of web development when I was 14. I remember seeing “Hello World” on an actual web page for the first time.",
        "Once I had my own PC, I could try things out whenever I wanted. One of the first things I tried was writing a game. I picked Snake and made it in C++. I had no idea what GitHub was back then.",
      ],
      game: "snake",
    },
    {
      label: "London, 2022",
      title: "Seven months to sit my GCSEs",
      image: "assets/img/stratford.jpg",
      alt: "The Stratford skyline in East London",
      text: [
        "I was 17 when I moved back to the UK in 2022. My mum hoped I’d go into healthcare. I’d finally found schools where I could study computer science, and that was all I wanted to do.",
        "The problem was getting in. I didn’t have GCSEs, and at my age I struggled to find a sixth form that would take me. I eventually got a place at NewVIc and sat my GCSEs seven months later. I got a 6 in Maths, a 5 in English, 6–5 in Combined Science and a 6 in Media Studies.",
        "I could take A-level Computer Science, but I needed two more subjects. My grades weren’t high enough for the ones I wanted, Maths and Physics. When I asked what else I could do, the college offered me a place on the BTEC in Computer Science and Games Development. I had to keep my grades up for the whole course or I’d lose my place.",
      ],
    },
    {
      label: "NewVIc",
      title: "My time at NewVIc",
      text: [
        "By the end of my first year I was top of the computer science department. I became the student rep and sat in on department meetings to bring up problems people in my class were having.",
        "I joined the Student Council and became a peer mentor too. I remembered how hard it had been to work out my options when I first arrived. I wanted new students to have someone they could ask.",
        "When Ofsted visited, I was one of the students chosen to talk about the course and answer technical questions. I finished with D*DD and got into Brunel University London.",
      ],
    },
    {
      label: "Brunel University London",
      title: "Getting a SwiftBot home",
      image: "assets/img/brunel.jpg",
      alt: "Brunel University London campus",
      text: [
        "I’m studying Computer Science at Brunel, specialising in software engineering. One of my favourite assignments so far involved a little Raspberry Pi robot called a SwiftBot.",
        "For my project, SwiftZig, you show the robot a QR code. It drives in a zigzag, changes the colour of its lights at each turn, then turns around and retraces its route. Getting it to finish where it started took a lot more work than I expected.",
        "A turn that worked on one floor could be off on another. Even the battery level made a difference. I wrote a tool to time the turns and measured where the robot ended up after each run. On a six-section route I got it back to within 5 cm of the starting point. I earned an A+ for the coursework and an A* for code quality.",
      ],
    },
    {
      label: "rutovfx",
      title: "You might know me as rutovfx",
      text: [
        "That’s the name I use for my anime edits on TikTok and YouTube. I taught myself After Effects and Blender, and I still spend a lot of my free time editing.",
        "I used to pay for software to upscale my clips. Sometimes I’d wait ages for a video to finish and still be unhappy with how it looked. I decided to write something I could use myself.",
        "That’s how FookUpscaler started. It’s a Windows app I wrote in C#. I expected the hard part to be improving the image quality. Some of the trickiest work turned out to be getting the finished MP4s to behave. I ended up editing the metadata byte by byte.",
      ],
    },
    {
      label: "Now",
      title: "What I’m working on now",
      text: [
        "For the Google Gemini Live Agent Challenge I built a tool that can look up the dimensions of a part, model it in FreeCAD and write a report. I’m working on what happens when it clicks the wrong thing. How do you get it to recognise the wrong window and find its way back?",
        "I’ve also been working with LiDAR data to see how a drone could navigate without GPS. Some of my other work lives in private repositories.",
      ],
    },
  ],
  education: [
    {
      place: "Brunel University London",
      where: "Uxbridge, London",
      url: "https://www.brunel.ac.uk/",
      course: "BSc (Hons) Computer Science (Software Engineering)",
      grade: "In progress",
      text: "Software engineering, Java, robotics and team projects. Robotics coursework: A+, with an A* for code quality.",
      modules: [
        "Java programming",
        "Robotics with SwiftBot",
        "Software engineering",
        "Team project (Simon Swift)",
      ],
    },
    {
      place: "Newham Sixth Form College (NewVIc)",
      where: "London",
      url: "https://www.newvic.ac.uk/",
      course: "BTEC Level 3, Computer Science and Games Development",
      grade: "D*DD",
      text: "Accepted on condition of excellent grades throughout. Finished as the top student in the computer science department. Course rep, Student Council rep, peer mentor and student speaker for the Ofsted inspection.",
      modules: ["Object-oriented programming", "Games development", "Mobile development"],
    },
    {
      place: "Newham Sixth Form College (NewVIc)",
      where: "London",
      url: "https://www.newvic.ac.uk/",
      course: "GCSEs in seven months",
      grade: "Maths 6 · Combined Science 6-5 · Media Studies 6 · English 5",
      text: "I arrived in the UK at 17 with no GCSEs and took them in a single seven-month push.",
      modules: [],
    },
    {
      place: "Secondary school, Accra",
      where: "Ghana",
      url: "",
      course: "Business, plus a part-time IT school alongside it",
      grade: "Top of my IT class every year",
      text: "My school didn't offer computer science, so I studied Business and took IT classes part time. Before that, I learned C++ in Dev-C++ in a summer programme at Happy Kids School.",
      modules: [],
    },
  ],
  roles: [
    {
      title: "Computer Science student representative",
      org: "NewVIc",
      text: "Spoke for students in department meetings and helped work through problems in IT with staff.",
    },
    {
      title: "Student speaker, Ofsted inspection",
      org: "NewVIc",
      text: "Chosen to speak to inspectors about student life and answer their technical questions.",
    },
    {
      title: "Student Council representative",
      org: "NewVIc",
      text: "Represented students across the college.",
    },
    {
      title: "Peer mentor",
      org: "NewVIc",
      text: "Helped new students settle in, because I'd been the new one too.",
    },
  ],
  languages: [
    ["English", "Fluent"],
    ["Twi", "Native"],
  ],
  interests: [
    {
      group: "Software",
      items: ["Full-stack web apps", "Developer tools", "Open source", "Desktop apps"],
    },
    {
      group: "AI",
      items: ["Computer-use agents", "Multi-agent planning", "AI upscaling", "Computer vision"],
    },
    { group: "Hardware", items: ["PC building and repair", "Raspberry Pi robots", "Drones and LiDAR"] },
    {
      group: "Creative tech",
      items: ["VFX and motion design", "3D in Blender", "Video pipelines with FFmpeg"],
    },
  ],
  outside:
    "When I'm not coding or editing, I'm usually making small 3D designs and animations in Blender just for fun, watching anime, gaming, at the gym or playing football. I listen to a lot of music, and I still can't walk past a broken PC without wanting to open it up.",
  hobbies: [
    "3D design",
    "Blender animation",
    "Anime",
    "Gaming",
    "Gym",
    "Football",
    "Music",
    "Fixing hardware",
    "Video editing",
  ],
};

/* Pictures from the internet used on the site, with their licences (shown on the Credits page).
   Replace any of them with your own photos whenever you like. */
export const IMAGE_CREDITS = [
  {
    file: "assets/img/accra.jpg",
    what: "Accra skyline",
    author: "Synth85",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Accra_Skyline.jpg",
  },
  {
    file: "assets/img/pc-case.jpg",
    what: "ATX computer case",
    author: "Tiia Monto",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:ATX_computer_case.jpg",
  },
  {
    file: "assets/img/devcpp.jpg",
    what: "Hello World in Dev-C++",
    author: "OxyLight",
    license: "CC BY 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Hello_World_program_in_Dev_C%2B%2B.png",
  },
  {
    file: "assets/img/stratford.jpg",
    what: "Stratford skyline",
    author: "The wub",
    license: "CC BY-SA 4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Stratford_skyline_from_north_end_of_Hackney_Marshes_2022-03-12.jpg",
  },
  {
    file: "assets/img/brunel.jpg",
    what: "Brunel University London campus",
    author: "DiscoA340",
    license: "CC0",
    source:
      "https://commons.wikimedia.org/wiki/File:Brunel_University_London_Campus_(August_2023)_05.jpg",
  },
  {
    file: "assets/img/raspberry-pi.jpg",
    what: "Raspberry Pi 4 Model B",
    author: "Laserlicht",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Top.jpg",
  },
  {
    file: "assets/img/freecad.jpg",
    what: "FreeCAD",
    author: "Tony Rotondas",
    license: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:FreeCAD_Arrays.png",
  },
  {
    file: "assets/img/lidar.jpg",
    what: "Ouster lidar point cloud",
    author: "Daniel L. Lu",
    license: "CC BY 4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Ouster_OS1-64_lidar_point_cloud_of_intersection_of_Folsom_and_Dore_St,_San_Francisco.png",
  },
];

const GH = "https://github.com/mannycodes20/";

export const PROJECTS = [
  {
    slug: "ticktrack-uk",
    featured: true,
    category: "Full stack",
    year: "2026",
    title: "TickTrack UK",
    summary:
      "A map for pet owners to check where ticks have been reported in the UK and add their own sightings.",
    tags: ["React", "TypeScript", "Leaflet", "Express", "Prisma", "SQLite", "Zod"],
    image: "assets/projects/ticktrack.jpg",
    links: { github: GH + "ticktrack-uk", site: "", demo: "https://youtu.be/N7NBXSH8kqI" },
    what: "For the Elanco placement task, I turned a set of tick reports into a map covering the UK’s 12 regions. You can look up a town, filter sightings by date or species and share a link to your area. I also added a guide to the five species in the dataset and a form for reporting a sighting.",
    how: [
      "The frontend is React 19 with TypeScript, built with Vite. The map uses Leaflet with OpenStreetMap tiles and GeoJSON region outlines.",
      "The backend is Node.js with Express 5. Data lives in SQLite through Prisma, so there's no database server to install.",
      "Zod checks every query, form submission and incoming Elanco record, with a clear error message for each field. helmet and cors lock down the API.",
      "I tracked each feature in a separate issue and ran tests with GitHub Actions before merging changes.",
      "The seasonal chart and timeline are plain HTML and CSS, with no chart library, to keep the site small.",
    ],
    run: `git clone https://github.com/mannycodes20/ticktrack-uk.git
cd ticktrack-uk

# 1. API (first terminal)
cd server
npm install
cp .env.example .env
npx prisma migrate deploy
npm run dev

# 2. Website (second terminal)
cd client
npm install
npm run dev
# open http://localhost:5173`,
  },
  {
    slug: "general-computer-use-agent",
    featured: true,
    category: "AI agents",
    year: "2026",
    title: "General Computer Use Agent",
    summary:
      "Ask it to design a part and it can research the dimensions, model it in FreeCAD and write up the design.",
    tags: ["Python", "Gemini", "Computer Use", "FreeCAD", "Playwright", "Multi-agent"],
    image: "assets/img/freecad.jpg",
    links: { github: GH + "General_Computer_Use_Agent-", site: "", demo: "" },
    what: "For the Google Gemini Live Agent Challenge, I wanted to see how much of a design task an AI could handle on a Linux desktop. Take a request like “Make a bracket for an M6 bolt.” One agent looks up the bolt dimensions, another models the bracket in FreeCAD and a third writes a report with the sources.",
    how: [
      "The CAD and Research agents use Gemini's Computer Use vision model. They take a screenshot, decide what to do, then click and type using xdotool.",
      "For precise geometry, the CAD agent runs Python macros directly in FreeCAD's console instead of drawing everything by hand.",
      "A planner powered by Gemini 3.1 Pro routes each request across the specialist agents and passes results between them.",
      "The Research agent drives Chromium through Playwright, reads pages and pulls out structured data with source links. The Documentation agent turns that into reports with fpdf2 and python-docx.",
      "The hardest part was getting the agents to notice their own mistakes and recover instead of crashing.",
    ],
    run: `# Runs on an Ubuntu desktop VM (setup steps are in the README)
python main.py

# or one command
python main.py "Make a bracket for an M6 bolt"
python main.py --cad "Create a 30mm cube in FreeCAD"`,
  },
  {
    slug: "fookupscaler",
    featured: true,
    category: "Desktop app",
    year: "2026",
    title: "FookUpscaler",
    summary: "The Windows app I use to upscale footage for my rutovfx edits.",
    tags: ["C#", "WPF", ".NET", "Real-ESRGAN", "FFmpeg"],
    image: "",
    links: { github: GH + "FookUpscaler", site: "", demo: "" },
    what: "I kept paying for video upscaling software and waiting a long time for results I didn’t always like. I built FookUpscaler so I could process clips myself. It takes a video apart frame by frame, increases the resolution with Real-ESRGAN and puts the frames back together for editing.",
    how: [
      "The app is written in C# with WPF on .NET.",
      "FFmpeg pipelines split the video into frames and rebuild it after Real-ESRGAN has upscaled them.",
      "Some of my files had edge cases standard libraries couldn't handle, so I patched the MP4 metadata myself at the byte level.",
    ],
    run: `git clone https://github.com/mannycodes20/FookUpscaler.git
# open FookUpscaler.slnx in Visual Studio 2022, then press F5`,
  },
  {
    slug: "swiftzig",
    featured: false,
    category: "Robotics",
    year: "2026",
    title: "SwiftZig",
    summary:
      "A QR code sets the route. After twelve corners, my SwiftBot finished within 5 cm of where it started.",
    tags: ["Java", "Maven", "Raspberry Pi", "JUnit"],
    image: "assets/img/raspberry-pi.jpg",
    links: { github: GH + "SwiftZig-Public", site: "", demo: "" },
    what: "I programmed a Raspberry Pi robot in Java to follow a zigzag and retrace its steps. The QR code tells it how far to drive, how many sections to cover and which colours to show as it turns. The robot logs each trip so I can compare runs.",
    how: [
      "A parent class handles movement, turns and LEDs, and the main program reads and validates the QR input.",
      "A separate calibration tool tunes wheel drift and turn timing before a live run. I settled on 475 ms for a 90° turn.",
      "Distance is calculated from speed. 50 cm at full speed takes about 1000 ms, and other distances scale from that.",
      "On a 6-section zigzag the robot returns within 5 cm of where it started, after 12 corners.",
    ],
    run: `git clone https://github.com/mannycodes20/SwiftZig-Public.git
cd SwiftZig-Public
mvn clean package
java -cp target/classes:src/main/java/SwiftBot-API-6.0.0.jar Main`,
  },
  {
    slug: "simon-swift",
    featured: false,
    category: "Robotics",
    year: "2025",
    title: "Simon Swift",
    summary: "A team project at Brunel using Java to program a SwiftBot.",
    tags: ["Java", "Maven", "Team project"],
    image: "",
    links: { github: GH + "Simon-Swift---SwiftBot", site: "", demo: "" },
    what: "My group worked with one of Brunel’s Raspberry Pi robots. We wrote the software in Java and used Maven to build it.",
    how: [],
    run: `git clone https://github.com/mannycodes20/Simon-Swift---SwiftBot.git
cd Simon-Swift---SwiftBot
mvn clean package`,
  },
  {
    slug: "lidar-drone-navigation",
    featured: false,
    category: "Research",
    year: "",
    title: "LiDAR for drone navigation",
    summary: "I’m testing how a drone could use a LiDAR map to find its way when there’s no GPS signal.",
    tags: ["Python", "LiDAR"],
    image: "assets/img/lidar.jpg",
    links: { github: "", site: "", demo: "" },
    what: "So far I’ve written the Python code that processes the mapping data. The next step is working out how to turn those measurements into steering decisions.",
    how: ["I use Python to process the mapping data."],
    run: "",
  },
  {
    slug: "shopping-cart-system",
    featured: false,
    category: "Java",
    year: "2026",
    title: "Shopping Cart System",
    summary: "A small shopping cart that runs in the terminal.",
    tags: ["Java", "Console"],
    image: "",
    links: { github: GH + "Shoping-Cart-System", site: "", demo: "" },
    what: "I used Java to model a shopping cart and built a text interface so you can try it from the command line.",
    how: [],
    run: "",
  },
  {
    slug: "madlib-game",
    featured: false,
    category: "Java",
    year: "2026",
    title: "MadLibs Game",
    summary: "A word game that turns your answers into a short story.",
    tags: ["Java", "Console"],
    image: "",
    links: { github: GH + "Madlib-Game", site: "", demo: "" },
    what: "The program asks for words before it shows you the story. Once you’ve answered, it fills in the blanks and prints the result in the terminal.",
    how: [],
    run: "",
  },
];

/* For a local edit, pair assets/videos/name.mp4 with assets/posters/name.jpg.
   Mark artwork true if you also have a full-size name.png title frame. */
function localEdit(title, name, artwork = false) {
  const video = "assets/videos/" + name + ".mp4";
  return {
    title,
    video,
    url: video,
    platform: "Portfolio",
    poster: "assets/posters/" + name + ".jpg",
    ...(artwork ? { artwork: "assets/posters/" + name + ".png" } : {}),
  };
}

export const RENDERS = [
  { title: "Last Passenger", file: "passenger" },
  { title: "Merebrook Road", file: "merebrook-road" },
  { title: "Night Line", file: "night-line" },
  { title: "Asta Among the Ruins", file: "asta-ruins" },
  { title: "Silver & Lead", file: "gun-scene", still: true },
].map(({ file, ...scene }) => ({
  ...scene,
  src: "assets/blender/" + file + (scene.still ? ".png" : ".mp4"),
  poster: "assets/blender/" + file + ".jpg",
}));

const TT = "https://www.tiktok.com/@rutovfx/video/";
export const EDITS = [
  localEdit("Only Yuta", "yuta", true),
  localEdit("Ashes", "ashes", true),
  localEdit("The Final Battle", "the-final-battle", true),
  localEdit("American Girl · MEP", "american-girl"),
  localEdit("Chain Jail", "chain-jail"),
  localEdit("Rudeus vs Orsted", "rudeus-vs-orsted"),
  {
    title: "Rockwav",
    url: TT + "7703977535012392214",
    video: "assets/videos/rockwav.mp4",
    poster: "assets/posters/rockwav.jpg",
  },
  {
    title: "Daytona · Obito vs Kakashi",
    url: TT + "7696584058813402390",
    video: "assets/videos/daytona-obito-vs-kakashi.mp4",
    poster: "assets/posters/daytona-obito-vs-kakashi.jpg",
  },
  {
    title: "The Dairy · Mushoku Tensei",
    url: TT + "7690697573635476758",
    video: "assets/videos/mushoku-tensei.mp4",
    poster: "assets/posters/mushoku-tensei.jpg",
  },
  {
    title: "Monogatari",
    url: TT + "7686064053998931222",
    video: "assets/videos/monogatari.mp4",
    poster: "assets/posters/monogatari.jpg",
  },
  {
    title: "Black Clover (experimental)",
    url: TT + "7680661724806139158",
    video: "assets/videos/black-clover.mp4",
    poster: "assets/posters/black-clover.jpg",
  },
  {
    title: "Aang vs Ozai",
    url: TT + "7673418664468630806",
    video: "assets/videos/aang-vs-ozai.mp4",
    poster: "assets/posters/aang-vs-ozai.jpg",
  },
  {
    title: "Static · Evangelion",
    url: TT + "7669737753210342678",
    video: "assets/videos/static-evangelion.mp4",
    poster: "assets/posters/static-evangelion.jpg",
  },
  {
    title: "Toji · Lights Out",
    url: TT + "7663243362689928470",
    video: "assets/videos/finished.mp4",
    poster: "assets/posters/finished.jpg",
  },
  // Edits without a video file are hidden, so this one only shows once you add its mp4:
  { title: "", url: TT + "7659343705039457558" },
];

export const POSTS = [
  ...readers,
  {
    slug: "my-first-pc",
    type: "Journal",
    title: "How I built my first PC in Accra",
    date: "",
    minutes: 1,
    excerpt:
      "I didn’t know what a motherboard was. A few broken PCs later, I had a machine I could write my first game on.",
    body: [
      "If one of my friends in Accra told me they’d got a new computer, I wanted to know what they were doing with the old one.",
      "I was living with my grandma and we couldn’t afford to buy a PC. So I started asking for the ones my friends’ families were getting rid of. Most of them didn’t work.",
      "To be honest, I didn’t even know what a motherboard was. I’d open up a case, take out the RAM, the hard drive and whatever cables I could use, then try them in another machine. I even kept the parts I couldn’t get working.",
      "I watched a lot of YouTube videos about hardware when I could. We didn’t have Wi-Fi at home, though, and every video came out of my mobile data. There was only so much I could look up.",
      "I plugged things into the wrong slots. I’d turn the PC on and get a black screen. Then I’d swap one part and try again. If I changed three things at once, I’d have no idea which one had made the difference.",
      "Eventually the screen came on.",
      "I can still tell you what was in that computer. A Pentium processor, 2 GB of DDR2 RAM and a 500 GB hard drive.",
      "## What I did with it",
      "I’d learnt some C++ at a summer programme at Happy Kids School. Now I had a computer at home to experiment with, so I decided to try making a game.",
      "It was Snake. That was the first game I ever wrote.",
      "I didn’t even know what GitHub was back then. The version you can play here is a new one made for the browser.",
    ],
  },
];

/* Add tracks once the audio files and credits are available.
   Example: { title: "Late night", artist: "Artist", src: "assets/music/track1.mp3",
              cover: "assets/covers/track1.jpg", credit: "Artist via Pixabay" } */
export const TRACKS = [];
