// Drawings of the gDeskPoint windows. They are illustrations, not screenshots:
// the texts are those of the program, which is in English.
import { Logo } from './Icons.jsx';

function Win({ title, children, className = '', label }) {
  return (
    <div className="mock" role="img" aria-label={label || title}>
      <div className={`win ${className}`} aria-hidden="true">
        <div className="win-bar">
          <Logo size={14} />
          <span className="win-title">{title}</span>
          <span className="win-ctl"><i className="c-min" /><i className="c-max" /><i className="c-close" /></span>
        </div>
        <div className="win-body">{children}</div>
      </div>
    </div>
  );
}

const computers = [
  ['RECEPTION-PC', '482 913 705', 'Online', ''],
  ['WAREHOUSE-01', '730 118 264', 'Online', ''],
  ['ACCOUNTING-2', '195 660 432', 'Online', ''],
  ['MARTA-LAPTOP', '871 204 359', 'Online', 'Administrator'],
  ['SERVER-FILES', '604 377 120', 'Online', ''],
  ['MEETING-ROOM', '268 945 013', 'Offline', ''],
];

export function MainMock() {
  return (
    <Win title="gDeskPoint" label="gDeskPoint: this computer's ID and the list of computers">
      <div className="m-main">
        <div className="m-card m-this">
          <div>
            <div className="m-cap">THIS COMPUTER</div>
            <div className="m-id">871 204 359</div>
            <div className="m-sec">MARTA-LAPTOP</div>
            <div className="m-state"><i className="dot ok" />Connected to gdesk.example.com</div>
          </div>
          <div className="m-row">
            <span className="m-btn">Administration</span>
            <span className="m-btn">Settings</span>
          </div>
        </div>
        <div className="m-card m-connect">
          <b>Connect to ID</b>
          <span className="m-input">482 913 705</span>
          <span className="m-btn accent">Connect</span>
        </div>
        <div className="m-tabs"><span className="on">Computers</span><span>Recent</span></div>
        <div className="m-table">
          <div className="m-tr hd"><span>Name</span><span>ID</span><span>Status</span><span>Role</span></div>
          {computers.map(([name, id, state, role], i) => (
            <div className={`m-tr${i === 0 ? ' sel' : ''}${state === 'Offline' ? ' off' : ''}`} key={id}>
              <span>{name}</span><span>{id}</span>
              <span><i className={`dot ${state === 'Online' ? 'ok' : ''}`} />{state}</span><span>{role}</span>
            </div>
          ))}
        </div>
      </div>
    </Win>
  );
}

function RemoteDesk() {
  return (
    <div className="m-desk">
      <div className="m-bloom" />
      <div className="m-notice"><i className="dot live" />Controlled by MARTA-LAPTOP<span>Disconnect</span></div>
      <div className="m-app">
        <div className="m-app-bar"><i /><i /><i /></div>
        <div className="m-app-body">
          <div className="m-side"><i /><i /><i /><i /></div>
          <div className="m-sheet">
            {Array.from({ length: 6 }, (_, r) => (
              <div key={r}>{Array.from({ length: 5 }, (_, c) => <i key={c} style={{ opacity: r === 0 ? 0.9 : 0.35 + ((r * 3 + c * 5) % 4) / 10 }} />)}</div>
            ))}
          </div>
        </div>
      </div>
      <div className="m-taskbar"><i className="start" /><i /><i /><i /><i className="on" /><span>10:42</span></div>
    </div>
  );
}

export function ViewerMock() {
  return (
    <Win title="RECEPTION-PC (482 913 705) – gDeskPoint" className="dark" label="gDeskPoint viewer showing a remote desktop">
      <div className="m-toolbar">
        <span className="m-status"><i className="dot ok" />Connected · Direct</span>
        <span className="m-sel">Balanced</span>
        <span className="m-sel">60 fps</span>
        <span className="m-sel">Monitor 1</span>
        <span className="m-tbtn on">Audio on</span>
        <span className="m-tbtn">Drive</span>
        <span className="m-tbtn">Files</span>
        <span className="m-tbtn hide-s">Ctrl+Alt+Del</span>
        <span className="m-tbtn hide-s">Full screen</span>
        <span className="m-tbtn accent">Disconnect</span>
      </div>
      <RemoteDesk />
    </Win>
  );
}

const localFiles = [['d', 'Drivers', ''], ['d', 'Manuals', ''], ['f', 'printer-setup.exe', '48.2 MB'], ['f', 'network-map.pdf', '1.4 MB'], ['f', 'license.txt', '2 KB']];
const remoteFiles = [['d', 'Desktop', ''], ['d', 'Documents', ''], ['d', 'Downloads', ''], ['f', 'report.pdf', '820 KB'], ['f', 'report (1).pdf', '820 KB']];

function Pane({ title, path, files, sel }) {
  return (
    <div className="m-pane">
      <div className="m-cap">{title}</div>
      <div className="m-input">{path}</div>
      <div className="m-files">
        {files.map(([kind, name, size], i) => (
          <div className={i === sel ? 'sel' : ''} key={name}><i className={kind === 'd' ? 'folder' : 'file'} /><span>{name}</span><em>{size}</em></div>
        ))}
      </div>
    </div>
  );
}

export function FilesMock() {
  return (
    <Win title="Files – RECEPTION-PC" label="gDeskPoint file transfer window with two panes">
      <div className="m-filewin">
        <div className="m-panes">
          <Pane title="THIS COMPUTER" path="D:\Support" files={localFiles} sel={2} />
          <div className="m-arrows"><span className="m-btn accent">→</span><span className="m-btn">←</span></div>
          <Pane title="RECEPTION-PC" path="C:\Users\reception" files={remoteFiles} sel={-1} />
        </div>
        <div className="m-queue">
          <div><span>printer-setup.exe → C:\Users\reception</span><b><i style={{ width: '64%' }} /></b><em>64%</em></div>
          <div><span>Manuals → C:\Users\reception</span><b><i style={{ width: '0%' }} /></b><em>Queued</em></div>
        </div>
      </div>
    </Win>
  );
}

export function DriveMock() {
  return (
    <div className="m-stack">
      <Win title="This PC" label="Windows Explorer on the remote computer showing the shared drive">
        <div className="m-explorer">
          <div className="m-cap">DEVICES AND DRIVES</div>
          <div className="m-drives">
            <div><i className="disk" /><span><b>Local Disk (C:)</b><u><i style={{ width: '58%' }} /></u><em>198 GB free of 476 GB</em></span></div>
          </div>
          <div className="m-cap">NETWORK LOCATIONS</div>
          <div className="m-drives">
            <div className="sel"><i className="disk net" /><span><b>MARTA-LAPTOP (gDesk) (G:)</b><em>Support · Drivers</em></span></div>
          </div>
        </div>
      </Win>
      <div className="m-dialog" aria-hidden="true">
        <div className="m-dialog-in">
        <div className="m-dialog-title">Shared drive</div>
        <div className="m-radio"><i />Every disk of this computer</div>
        <div className="m-radio on"><i />Only these folders</div>
        <div className="m-folders"><span>D:\Support</span><span>D:\Drivers</span></div>
        <div className="m-check"><i />Allow the remote computer to change and delete files</div>
        <div className="m-row end"><span className="m-btn">Cancel</span><span className="m-btn accent">Share</span></div>
        </div>
      </div>
    </div>
  );
}

export function DirectDiagram() {
  return (
    <div className="diagram" role="img" aria-label="Two computers connected directly, with the server as control channel and fallback">
      <svg viewBox="0 0 560 330" aria-hidden="true">
        <defs>
          <linearGradient id="dg" gradientUnits="userSpaceOnUse" x1="150" x2="410" y1="0" y2="0">
            <stop offset="0" stopColor="#4A8BE6" /><stop offset="1" stopColor="#5fd58a" />
          </linearGradient>
        </defs>
        <path className="d-relay" d="M140 232 L280 92 L420 232" />
        <path className="d-direct" d="M150 250 H410" stroke="url(#dg)" />
        <g className="d-node" transform="translate(220 34)">
          <rect width="120" height="64" rx="14" />
          <text x="60" y="30" className="d-name">gDeskServer</text>
          <text x="60" y="48" className="d-sub">Linux</text>
        </g>
        <g className="d-node" transform="translate(40 214)">
          <rect width="124" height="72" rx="14" />
          <text x="62" y="32" className="d-name">gDeskPoint</text>
          <text x="62" y="51" className="d-sub">MARTA-LAPTOP</text>
        </g>
        <g className="d-node" transform="translate(396 214)">
          <rect width="124" height="72" rx="14" />
          <text x="62" y="32" className="d-name">gDeskPoint</text>
          <text x="62" y="51" className="d-sub">RECEPTION-PC</text>
        </g>
        <g className="d-tag" transform="translate(280 250)">
          <rect x="-58" y="-14" width="116" height="28" rx="14" />
          <text y="5">Direct · QUIC</text>
        </g>
        <text className="d-note" x="166" y="150" textAnchor="end">TLS</text>
        <text className="d-note" x="394" y="150">TLS</text>
        <text className="d-note" x="280" y="312" textAnchor="middle">End-to-end encrypted</text>
      </svg>
    </div>
  );
}

const audit = [
  ['10:42', 'Session started', 'MARTA-LAPTOP → RECEPTION-PC'],
  ['10:42', 'Session direct', 'MARTA-LAPTOP → RECEPTION-PC'],
  ['10:17', 'Computer enrolled', 'WAREHOUSE-01'],
  ['10:15', 'Enrollment code created', 'by MARTA-LAPTOP'],
  ['09:58', 'Session ended', 'MARTA-LAPTOP → SERVER-FILES · 12 min'],
  ['09:31', 'Computer revoked', 'OLD-KIOSK'],
];

export function AdminMock() {
  return (
    <Win title="Administration – gDeskPoint" label="gDeskPoint administration window with the audit log">
      <div className="m-admin">
        <div className="m-tabs"><span>Computers</span><span>Enrollment codes</span><span className="on">Audit log</span></div>
        <div className="m-table audit">
          <div className="m-tr hd"><span>Time</span><span>Event</span><span>Detail</span></div>
          {audit.map(([time, event, detail], i) => (
            <div className="m-tr" key={i}><span>{time}</span><span>{event}</span><span>{detail}</span></div>
          ))}
        </div>
        <div className="m-row end"><span className="m-btn">New enrollment code</span><span className="m-btn danger">Revoke</span></div>
      </div>
    </Win>
  );
}
