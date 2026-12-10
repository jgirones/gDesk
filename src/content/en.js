export default {
  meta: {
    title: 'gDesk · Remote desktop on your own server',
    description:
      'Remote desktop for Windows on your own server: control the computers of your organization with end-to-end encryption and no ports to open.',
    imageAlt: 'gDesk: remote support on your own server',
  },
  nav: {
    features: 'Features',
    everything: 'Everything included',
    security: 'Security',
    faq: 'Questions',
    contact: 'Contact',
    download: 'Download',
    demo: 'Request a demo',
    menu: 'Menu',
    language: 'Language',
    footer: 'Footer',
    skip: 'Skip to content',
  },
  hero: {
    pill: 'Remote desktop · Your own server · Windows',
    title1: 'Remote support,',
    title2: 'on your own server.',
    lead: 'gDesk connects the Windows computers of your organization so you can control them remotely: screen, keyboard, files and sound. With your server, your rules and end-to-end encryption.',
    primary: 'Request a demo',
    secondary: 'Download gDeskPoint',
    trust: ['No ports to open', 'End-to-end encryption', 'Direct connection between computers', 'Every session audited'],
  },
  whom: {
    title: 'Made for the three sides of remote support',
    items: [
      {
        title: 'Those who give support',
        text: 'Open the list of computers, pick one and work as if you were sitting at it: several monitors, sound, files and your own disk at hand.',
      },
      {
        title: 'Those who receive it',
        text: 'They always see who controls their computer, can end the session with one button and keep using their keyboard and mouse.',
      },
      {
        title: 'Those who administer',
        text: 'Decide which computers join with enrollment codes, revoke instantly and read the audit log of every session.',
      },
    ],
  },
  features: {
    eyebrow: 'Features',
    title: 'From the list of computers to the remote desktop, in one program',
    lead: 'A single program, gDeskPoint, on every computer: it both controls and is controlled.',
    items: [
      {
        tag: 'Connection',
        title: 'Connect by ID or from your list of computers',
        text: 'Every computer has a nine-digit ID and appears in the organization’s list with its status.',
        points: [
          ['No ports to open.', 'All connections are outbound (WebSocket over TLS): no router or firewall changes.'],
          ['Always available.', 'The service starts with Windows, before anybody signs in: you reach the sign-in screen too.'],
          ['Recent connections and saved passwords.', 'The passwords you choose to remember are protected by Windows for your account.'],
        ],
      },
      {
        tag: 'Session',
        title: 'Like sitting at the computer',
        text: 'H.265 or H.264 video at up to 60 frames per second, following the bandwidth that is actually available.',
        points: [
          ['Several monitors.', 'One, all in one window, or each in its own window to spread across your screens.'],
          ['Sound and clipboard.', 'What the remote computer plays, and copied text, both ways.'],
          ['Ctrl+Alt+Del and full screen.', 'With the remote pointer in its real shape.'],
        ],
      },
      {
        tag: 'Files',
        title: 'Files and folders, both ways',
        text: 'A two-pane window: your computer on the left, the remote one on the right.',
        points: [
          ['Drag or click.', 'Files and whole folders, queued, with their progress and a way to cancel.'],
          ['Nothing is ever overwritten.', 'A second report.pdf becomes report (1).pdf.'],
          ['With the permissions over there.', 'You reach what the user signed in on the remote computer can reach.'],
        ],
      },
      {
        tag: 'Shared drive',
        title: 'Your disk, as a drive on the remote computer',
        text: 'Lend your files to the computer you control: they appear there as a drive (for example G:) in Explorer and in every program, until the session ends.',
        points: [
          ['You choose what.', 'Every disk of your computer, or only the folders you pick.'],
          ['Read-only unless you say otherwise.', 'Your computer checks every request: nothing outside what you shared can be reached.'],
          ['No drivers to install.', 'It uses the WebDAV client that is part of Windows and travels encrypted inside the session.'],
        ],
      },
      {
        tag: 'Direct connection',
        title: 'Direct between computers whenever possible',
        text: 'A session starts through the server, so it works on any network. Right after, the two computers try to reach each other directly.',
        points: [
          ['On the same local network,', 'the traffic never leaves it.'],
          ['No interruptions.', 'If the direct link breaks, the session continues through the server within seconds.'],
          ['In plain sight.', 'The viewer shows whether the connection is direct or relayed.'],
        ],
      },
      {
        tag: 'Administration',
        title: 'The organization, from the program itself',
        text: 'Administrators manage computers, enrollment codes and the audit log from gDeskPoint.',
        points: [
          ['Enrollment codes.', 'Every new computer joins with a code created by an administrator.'],
          ['Immediate revocation.', 'A revoked computer is disconnected at once and its key is blocked.'],
          ['Audit log.', 'Enrollments, changes and sessions: who, whom, when and from where.'],
        ],
      },
    ],
  },
  everything: {
    eyebrow: 'In detail',
    title: 'Everything included',
    lead: 'No modules or extras: it all comes in the same installer.',
    cards: [
      {
        title: 'Remote session',
        points: ['H.265 or H.264 video, up to 60 fps', 'Three levels: speed, balanced and quality', 'Remote pointer in its real shape', 'Full screen and Ctrl+Alt+Del'],
      },
      {
        title: 'Sound and clipboard',
        points: ['Sound of the remote computer', 'Turned on and off with one button', 'Text clipboard, both ways'],
      },
      {
        title: 'Monitors',
        points: ['Remote monitor selector', 'All in one window, arranged as on the remote desk', 'Each monitor in its own window'],
      },
      {
        title: 'Files',
        points: ['Two-pane window', 'Files and whole folders', 'Queue with progress and cancel', 'Never overwrites'],
      },
      {
        title: 'Shared drive',
        points: ['Your disks or folders as a remote drive', 'Read-only, or with permission to change', 'Remembers the choice for each computer'],
      },
      {
        title: 'Access',
        points: ['Control password per computer', 'Or approval by the person present, within 60 seconds', 'Lockout after five wrong passwords', 'One controller per computer'],
      },
      {
        title: 'Computers without a monitor',
        points: ['Virtual display for servers and headless computers', 'Installs itself the first time it is needed', 'Active only during the session'],
      },
      {
        title: 'Updates and deployment',
        points: ['Computers update themselves from your server', 'Installer verified before it is installed', 'Unattended MSI installation: GPO, Intune or scripts'],
      },
      {
        title: 'Server',
        points: ['Linux x86_64 and ARM64', '.deb package with its service', 'Automatic Let’s Encrypt certificate, or your own', 'One folder to copy for the backup'],
      },
    ],
  },
  security: {
    eyebrow: 'Security',
    title: 'Your sessions, only between your computers',
    lead: 'The server brings the computers together, but cannot see what they exchange.',
    items: [
      { title: 'End-to-end encryption', text: 'Sessions are encrypted between the two computers. The server relays data it cannot read.' },
      { title: 'The password stays on the computers', text: 'The control password never reaches the server: it is checked between the two computers of the session.' },
      { title: 'Always in plain sight', text: 'The controlled computer shows a bar with the name of whoever controls it and a button to disconnect.' },
      { title: 'Your server, your data', text: 'One organization per server, on your infrastructure. Only computers with an enrollment code get in.' },
      { title: 'Revoking is immediate', text: 'A revoked computer is disconnected instantly and can only come back by enrolling again.' },
      { title: 'Permanent audit log', text: 'Enrollments, administrative actions and sessions are kept indefinitely. Metadata only, never content.' },
    ],
  },
  steps: {
    eyebrow: 'Getting started',
    title: 'Up and running in three steps',
    items: [
      { title: 'Install the server', text: 'A .deb package on a Linux machine with its domain. The certificate is obtained and renewed by itself.' },
      { title: 'Enroll the computers', text: 'Install gDeskPoint with the server address and an enrollment code. The first one creates the organization.' },
      { title: 'Connect', text: 'Pick a computer from the list or type its ID. Updates arrive by themselves.' },
    ],
  },
  download: {
    eyebrow: 'Download',
    title: 'gDeskPoint for Windows',
    lead: 'The program installed on every computer: the one that gives support and the one that receives it.',
    button: 'Download for Windows',
    file: 'MSI installer · 64-bit',
    needTitle: 'What you need',
    needs: [
      '64-bit Windows 10 (version 1903) or later',
      'The server address and an enrollment code: your administrator gives them to you',
      'Administrator rights on the computer to install',
    ],
    note: 'The installer is not code-signed, so Windows SmartScreen may show a warning. Choose “More info” and then “Run anyway”.',
    noServer: 'Does your organization have no server yet?',
    noServerLink: 'Request a demo',
  },
  faq: {
    eyebrow: 'Questions',
    title: 'Frequently asked questions',
    lead: ['If yours is missing, ', 'write to us', ' and we will answer.'],
    items: [
      {
        q: 'Do I have to open ports or change the router of the computers?',
        a: 'No. The computers only make outbound connections to your server, on port 443, so they work behind any usual router or firewall. Only the server has to be reachable from the Internet.',
      },
      {
        q: 'Can the server see what happens in a session?',
        a: 'No. The session is encrypted end to end between the two computers; the server only relays data it cannot read and records who connected to whom and when.',
      },
      {
        q: 'What happens when nobody is at the computer?',
        a: 'If you know its control password, the session starts without anybody doing anything, even on the Windows sign-in screen. If you do not, the person at the computer has 60 seconds to accept.',
      },
      {
        q: 'Does it work with servers or computers without a monitor?',
        a: 'Yes. gDeskPoint includes a virtual display that installs itself the first time a session finds no display, and is only active while the session lasts.',
      },
      {
        q: 'Which systems does it run on?',
        a: 'gDeskPoint runs on 64-bit Windows 10 (version 1903) or later. The server, gDeskServer, runs on Linux x86_64 and ARM64.',
      },
      {
        q: 'How are the computers updated?',
        a: 'You publish the new version on your server and every computer downloads it, verifies it and installs it by itself when it takes part in no session.',
      },
      {
        q: 'Where is the data kept?',
        a: 'On your server: the organization, the enrolled computers and the audit log. The content of the sessions is not stored anywhere.',
      },
    ],
  },
  contact: {
    eyebrow: 'Demo',
    title: 'Let’s see gDesk with your computers',
    lead: 'Tell us how many computers you want to support and how you do it today. We will answer with a proposal and, if you like, a demonstration.',
    form: {
      name: 'Name',
      company: 'Company',
      email: 'Email',
      phone: 'Phone',
      message: 'What do you need?',
      optional: 'optional',
      privacy: 'I agree that this data is used only to answer my request.',
      submit: 'Send request',
      sending: 'Sending…',
      success: 'Request sent. We will answer as soon as possible.',
      errors: {
        required: 'This field is required.',
        email: 'Enter a valid email address.',
        privacy: 'We need your consent to answer you.',
        too_long: 'The text is too long.',
        rate: 'Too many requests have been sent. Try again later.',
        send: 'The request could not be sent. Try again in a few minutes.',
      },
    },
  },
  footer: {
    tagline: 'Remote desktop on your own server.',
  },
};
