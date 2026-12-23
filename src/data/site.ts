// All of the site's words live here. Edit this file to update the site.
import type { ImageMetadata } from 'astro';
import windmill from '../assets/windmill.jpg';
import crane from '../assets/crane.jpg';
import airplane from '../assets/airplane.jpg';
import wheelAssembly from '../assets/wheel/assembly.jpg';
import wheelCad from '../assets/wheel/cad.jpg';
import tableLeg from '../assets/table-leg.png';
import femMesh from '../assets/fem-mesh.png';
import femStress from '../assets/fem-stress.png';
import femRender from '../assets/renders/fem.png';
import robotRender from '../assets/renders/robot.png';
import printerRender from '../assets/renders/printer.png';
import tunnelRender from '../assets/renders/tunnel.png';
import turbineRender from '../assets/renders/turbine.png';
import craneRender from '../assets/renders/crane.png';
import tableRender from '../assets/renders/table.png';
import airfieldRender from '../assets/renders/airfield.png';

export const person = {
  name: 'Kaustav Bhattacharya',
  email: 'kbhattacharya247@gmail.com',
  github: 'https://github.com/kaustavb4',
  linkedin: 'https://www.linkedin.com/in/kaustav-bhattacharya-92559632a',
  description:
    'Mechanical engineering student at UW–Madison working on shape-morphing robots, additive manufacturing and renewable energy.',
};

/** The big line after the animation. */
export const statement =
  'I like machines that roll, walk and lift things. I model them, print them, wire them up and keep testing until they work.';

export interface Project {
  title: string;
  /** Page address: /project/<slug>. Leave out for projects without a page. */
  slug?: string;
  summary: string;
  context: string;
  date: string;
  tools?: string[];
  image?: ImageMetadata;
  alt?: string;
  /** Still of the 3D model, and the color of the light behind it, for the home page tile. */
  render?: ImageMetadata;
  glow?: string;
  /** 3D model shown on the project page; see src/lib/models.ts. */
  model?: string;
  /** Shows the stress demo (src/components/FemDemo.astro) in place of a 3D model. */
  fem?: boolean;
  /** Button under the summary. */
  open?: { href: string; text: string; note?: string };
  /** Replaces the line under the 3D model. */
  modelNote?: string;
  sections?: { heading: string; body: string[] }[];
  /** Pictures after the 3D model, two across. `tint` colors a white background. */
  gallery?: { src: ImageMetadata; alt: string; caption: string; tint?: boolean }[];
  /** CAD image with a transparent background, shown whole on a lit panel. */
  cad?: { src: ImageMetadata; alt: string; caption: string; motion?: string };
  embed?: { title: string; src: string };
}

export const projects: Project[] = [
  {
    title: 'Shape-morphing wheel',
    slug: 'shape-morphing-wheel',
    summary:
      'A 4D-printed robot wheel designed to change into a leg or a ski.',
    context: 'AM2 Lab, UW–Madison',
    date: 'February 2026 – present',
    tools: ['SolidWorks', '3D printing', 'Simulation'],
    model: 'robot',
    render: robotRender,
    glow: '#8c9bb3',
    gallery: [
      { src: wheelAssembly, alt: 'Three orange printed rings joined at a hub inside a round black rim', caption: 'Three printed rings, joined inside the rim.' },
      { src: wheelCad, alt: 'CAD model of the wheel, with three linked rings inside a thin rim', caption: 'The wheel in CAD.', tint: true },
    ],
    sections: [
      {
        heading: 'The idea',
        body: ['Wheels are efficient on flat ground, legs can step over things, and skis spread load on soft surfaces. This project aims to put all three in one printed part, sized for a small four-legged robot called Stanford Pupper.'],
      },
      {
        heading: 'How it changes shape',
        body: ['The wheel is printed from a material that softens when it’s warm, so it can be set into a new shape and later return to the first one.'],
      },
      {
        heading: 'What I do',
        body: ['I model the wheel in SolidWorks, print it in the lab and simulate how it handles load.'],
      },
      {
        heading: 'Leading the team',
        body: ['I led an all-undergraduate team on the redesign, and we delivered it in time for a conference paper deadline.'],
      },
    ],
  },
  {
    title: 'Vertical-axis wind turbine',
    slug: 'windmill',
    model: 'turbine',
    render: turbineRender,
    glow: '#3d7f8c',
    summary: 'Blades bent from PVC pipe, charging a battery that runs outdoor lights.',
    context: 'Independent project, Appleton, WI',
    date: 'Summer 2025',
    tools: ['SolidWorks', 'FEA', '3D printing'],
    image: windmill,
    alt: 'Three-bladed vertical-axis wind turbine with curved white PVC blades on a metal stand',
    sections: [
      {
        heading: 'Why vertical',
        body: ['A vertical-axis turbine catches wind from any direction, which suits slow, shifting wind close to the ground.'],
      },
      {
        heading: 'The build',
        body: ['I heated and bent PVC pipe into three blades, then designed and 3D printed the parts that hold them to the shaft. I used stress analysis to keep the blades light but safe.'],
      },
      {
        heading: 'Power',
        body: ['A DC motor works as the generator. It charges a battery, and the battery runs a set of outdoor lights.'],
      },
    ],
  },
  {
    title: 'Joystick-controlled crane',
    slug: 'crane',
    model: 'crane',
    render: craneRender,
    glow: '#7d7468',
    summary: 'A four-motor crane that lifts a load, drives it over and sets it down on a target.',
    context: 'ME 201, team of three',
    date: 'Spring 2025',
    tools: ['CAD', 'Arduino', '3D printing'],
    image: crane,
    alt: 'Small wheeled crane with a white 3D-printed truss arm, blue motors, pulleys and exposed wiring',
    sections: [
      {
        heading: 'The brief',
        body: ['Lift a load, drive a set distance, and place the load on a target.'],
      },
      {
        heading: 'How it works',
        body: ['Two joysticks run four motors through an Arduino. I wrote the control code and did the wiring. The controls get finer near the center of the stick, and the counterweight holds still during a lift so the crane is less likely to tip.'],
      },
    ],
    embed: { title: 'Crane demo video', src: 'https://www.youtube-nocookie.com/embed/VmnEWTnlXfQ' },
  },
  {
    title: 'Wind tunnel probe support and airfoils',
    slug: 'wind-tunnel',
    model: 'tunnel',
    render: tunnelRender,
    glow: '#44699c',
    summary: 'A slim probe mount, plus airfoils for studying turbulence.',
    context: 'Experimental Fluid Mechanics Lab, UW–Madison',
    date: 'January – December 2025',
    tools: ['SolidWorks', 'CFD', 'Soldering'],
    sections: [
      {
        heading: 'Probe mount',
        body: ['Whatever holds a probe in a wind tunnel also disturbs the air. I designed a slim mount that keeps that small.'],
      },
      {
        heading: 'Airfoils',
        body: ['I made airfoils and tested how the shape of the trailing edge affects the turbulence behind them.'],
      },
      {
        heading: 'Microphones',
        body: ['I assembled and soldered an array of small microphones for sound and vibration measurements.'],
      },
    ],
  },
  {
    title: 'DLP resin printer',
    slug: 'dlp-printer',
    model: 'printer',
    render: printerRender,
    glow: '#6152b8',
    summary: 'Our lab’s own resin printer. I’m helping design and improve it.',
    context: 'AM2 Lab, UW–Madison',
    date: '2026',
    tools: ['DLP printing', 'Mechanical design'],
    sections: [
      {
        heading: 'How it works',
        body: ['A projector shines each layer onto liquid resin, and the light turns it solid.'],
      },
      {
        heading: 'What I do',
        body: ['I’m designing a new build stage, helping improve print quality, and I wrote the operating instructions with my lab mentor.'],
      },
    ],
  },
  {
    title: 'Walking table',
    slug: 'robotictable',
    model: 'table',
    render: tableRender,
    glow: '#8592a3',
    summary: 'A table on legs that finds its own way around. In progress.',
    context: 'Independent project',
    date: 'Started summer 2026',
    tools: ['CAD', 'Sensors', 'Controls'],
    modelNote: 'A model I made for this site. The legs move the way my CAD design does.',
    cad: {
      src: tableLeg,
      alt: 'CAD model of one leg: two triangular plates joined by four straight links and pins, with the foot at the bottom',
      caption: 'The real leg linkage, in CAD.',
      motion: 'How it moves. The dots trace the path of the foot.',
    },
    sections: [
      {
        heading: 'The idea',
        body: ['A table that gets up and walks. It uses legs instead of wheels, with sensors to find its way around obstacles.'],
      },
      {
        heading: 'Where it is now',
        body: ['I’m working on the legs, the sensors, the controls and the CAD.'],
      },
    ],
  },
  {
    title: 'FEM Visualizer',
    slug: 'fem-visualizer',
    fem: true,
    render: femRender,
    glow: '#8a5f86',
    summary: 'A web app that shows where a part is stressed, how it bends and whether it will hold.',
    open: {
      href: 'https://fem-visualizer.onrender.com',
      text: 'Open the app',
      note: 'It can take up to a minute to wake up.',
    },
    context: 'Independent project',
    date: 'September 2026 – present',
    tools: ['Python', 'React', 'D3'],
    modelNote: 'Three parts solved by the app. The bending is exaggerated so you can see it.',
    gallery: [
      { src: femMesh, alt: 'A link arm with three round holes, divided into a mesh of small triangles that get finer around the holes', caption: 'The app splits a part into small pieces.' },
      { src: femStress, alt: 'The same arm colored by stress, from blue to red, highest beside the large fixed hole and along the lower edge', caption: 'Then it shows where the stress is.' },
    ],
    sections: [
      {
        heading: 'What it does',
        body: ['Pick a ready-made part or draw your own, then choose where it’s held and where it’s loaded. The app colors it by stress and shows how it bends.'],
      },
      {
        heading: 'How it works',
        body: ['It splits a flat part into hundreds of small pieces, then solves for how they all move together under the load. That’s the finite element method, or FEM.'],
      },
    ],
  },
  {
    title: 'Voice-controlled kitchen',
    summary: 'A hackathon build that listens and watches. I programmed the hardware that ran it.',
    context: 'MadHacks, team project',
    date: 'November 2026',
  },
  {
    title: 'Electric and hydrogen aircraft',
    slug: 'aircraft',
    model: 'airfield',
    render: airfieldRender,
    glow: '#5d8fc4',
    summary: 'A semester on sustainable aviation, argued in three mock investor pitches.',
    context: 'EPD 275',
    date: 'Summer 2025',
    image: airplane,
    alt: 'Airliner seen from below, leaving four white contrails across a blue sky',
    sections: [
      {
        heading: 'The question',
        body: ['Could electric or hydrogen aircraft replace the ones we fly now? I looked at electric first, then hydrogen, then gave a verdict.'],
      },
      {
        heading: 'The format',
        body: ['I presented three times to the class and to an instructor playing an investor, so the engineering had to make sense to someone who wasn’t an engineer.'],
      },
    ],
    embed: {
      title: 'Final presentation slides',
      src: 'https://docs.google.com/presentation/d/e/2PACX-1vTFkbMyzuTg057Zn-UGIzcyJKUvzQpRcEMg15UIj2OCxiKnaalsiZClj05PQwh6zA/pubembed?start=false&loop=false&delayms=5000',
    },
  },
];

export const experience = [
  {
    place: 'Adaptive Materials & Advanced Manufacturing (AM2) Lab',
    role: 'Undergraduate research assistant, team lead',
    date: 'Feb 2026 – present',
    body: 'Designing, printing and simulating a shape-morphing robot wheel, and helping develop the lab’s resin printer.',
  },
  {
    place: 'Wisconsin Racing (Formula SAE)',
    role: 'Structures team, monocoque',
    date: 'Sep 2026 – present',
    body: 'Working on the car’s monocoque chassis, including carbon fiber layups.',
  },
  {
    place: 'Experimental Fluid Mechanics Lab',
    role: 'Undergraduate research assistant',
    date: 'Jan – Dec 2025',
    body: 'Designed a wind tunnel probe mount, tested airfoils and built a microphone array.',
  },
  {
    place: 'Wisconsin Space Program',
    role: 'Structures team',
    date: 'Sep 2024 – Jan 2025',
    body: 'Designed a nose cone for a liquid-fueled rocket.',
  },
  {
    place: 'EAA AirVenture, Oshkosh',
    role: 'Vintage flight line volunteer',
    date: 'Jul 2023 – present',
    body: 'Marshalling vintage aircraft on the ground and into parking.',
  },
];

export const skills = [
  { group: 'Design', items: 'SolidWorks, Onshape, AutoCAD, engineering drawings, GD&T, tolerance analysis' },
  { group: 'Simulation', items: 'Abaqus, ANSYS, COMSOL, CFD, MATLAB and Simulink, Python' },
  { group: 'Making', items: 'DLP and 3D printing, CNC machining, laser cutting, composite layup, soldering, Arduino' },
  { group: 'Testing', items: 'Experiment design, wind tunnel testing, tensile, compression and hardness tests, data analysis' },
];

// The stops on the home page track, in driving order. `x` is the position along it.
// There is rubble from 8 to 15 and snow from 18 to 27; the robot changes shape on both.
export interface TrackStop {
  id: string;
  label: string;
  x: number;
  model?: string;
  zoom?: number;
  title: string;
  text: string;
  meta?: string;
  link?: { href: string; text: string };
  photo?: { src: ImageMetadata; alt: string };
}

export const stops: TrackStop[] = [
  {
    id: 'start',
    label: 'Start',
    x: 0,
    zoom: 0.9,
    title: person.name,
    text: 'I build machines out of odd materials: liquid metal, resin, heated PVC pipe. I’m a mechanical engineering junior at UW–Madison.',
  },
  {
    id: 'wheel',
    label: 'Wheel',
    x: 11.5,
    zoom: 0.88,
    title: 'Wheels that want to be legs',
    text: 'This is my research. I design and 4D print a robot wheel that softens when it’s heated, so one part could roll, step or slide. It’s for a four-legged robot called Stanford Pupper.',
    meta: 'AM2 Lab, 2026 – present',
    link: { href: '/project/shape-morphing-wheel', text: 'How the wheel works' },
    photo: { src: wheelAssembly, alt: 'The real wheel, with three orange printed rings inside a black rim' },
  },
  {
    id: 'printer',
    label: 'Printer',
    x: 33,
    model: 'printer',
    title: 'We built the printer too',
    text: 'It cures liquid resin with light, one layer at a time. I’m designing a new build stage for it and helping improve the prints.',
    meta: 'AM2 Lab, 2026',
    link: { href: '/project/dlp-printer', text: 'Inside the printer' },
  },
  {
    id: 'tunnel',
    label: 'Wind tunnel',
    x: 51,
    model: 'tunnel',
    title: 'A year in the wind tunnel',
    text: 'I made airfoils, tested how the trailing edge stirs up the air behind it, and designed a probe mount that stays out of the flow.',
    meta: 'Experimental Fluid Mechanics Lab, 2025',
    link: { href: '/project/wind-tunnel', text: 'What I tested' },
  },
  {
    id: 'turbine',
    label: 'Turbine',
    x: 69,
    model: 'turbine',
    title: 'Wind power from plumbing parts',
    text: 'I heated PVC pipe until it bent, turned it into turbine blades, and used the wind to run my outdoor lights.',
    meta: 'Independent project, summer 2025',
    link: { href: '/project/windmill', text: 'How I built it' },
    photo: { src: windmill, alt: 'The real turbine, with three curved white PVC blades' },
  },
  {
    id: 'crane',
    label: 'Crane',
    x: 87,
    model: 'crane',
    title: 'A crane that keeps its balance',
    text: 'You drive it with two joysticks. It lifts a load and sets it down on a target, and a counterweight helps keep it upright. I wrote the control code.',
    meta: 'ME 201, team of three, spring 2025',
    link: { href: '/project/crane', text: 'Watch it run' },
    photo: { src: crane, alt: 'The real crane, with a 3D-printed truss arm and a lot of wiring' },
  },
  {
    id: 'table',
    label: 'Table',
    x: 105,
    model: 'table',
    title: 'A table that walks',
    text: 'Furniture should come to you. I’m working out the legs, the sensors and the controls now.',
    meta: 'Independent project, in progress',
    link: { href: '/project/robotictable', text: 'Where it’s at' },
  },
  {
    id: 'stress',
    label: 'Stress',
    x: 123,
    model: 'stress',
    title: 'See where a part strains',
    text: 'I built a web app that shows where a part is stressed, how it bends and whether it will hold. You can draw your own part and load it.',
    meta: 'Independent project, 2026 – present',
    link: { href: '/project/fem-visualizer', text: 'Inside the app' },
  },
  {
    id: 'racing',
    label: 'Race car',
    x: 141,
    model: 'racer',
    title: 'Carbon fiber, at speed',
    text: 'I’m on the structures team for Wisconsin Racing, our Formula SAE team. We work on the monocoque, the carbon fiber shell that holds the driver and everything else.',
    meta: 'Wisconsin Racing, 2026 – present',
  },
  {
    id: 'airfield',
    label: 'Airfield',
    x: 159,
    model: 'airfield',
    title: 'I also park airplanes',
    text: 'Every summer at EAA AirVenture in Oshkosh, I marshal vintage aircraft into their spots. In class, I spent a semester on whether electric and hydrogen planes could replace the ones we fly now.',
    meta: 'Vintage flight line volunteer, 2023 – present',
    link: { href: '/project/aircraft', text: 'The aircraft research' },
  },
  {
    id: 'court',
    label: 'Off the clock',
    x: 177,
    model: 'court',
    title: 'Off the clock',
    text: 'I write, mix and release music as k.b. I also play intramural basketball and soccer.',
  },
];
