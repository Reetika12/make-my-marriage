import {
  CalendarDays,
  Check,
  ChevronDown,
  CircleCheck,
  Clock3,
  Globe,
  ImagePlus,
  Images,
  LayoutDashboard,
  QrCode,
  SquareCheckBig,
  Store,
  Users,
  Wallet,
} from "lucide-react";
import { exampleWedding } from "./content";

const workspaceNavigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Events", icon: CalendarDays },
  { label: "Guests", icon: Users },
  { label: "Tasks", icon: CircleCheck },
  { label: "Expenses", icon: Wallet },
  { label: "Vendors", icon: Store },
  { label: "Wedding Website", icon: Globe },
  { label: "Photo Gallery", icon: Images },
];

export function WorkspacePreview() {
  return (
    <div
      className="workspace-preview"
      role="img"
      aria-label="Example wedding workspace for Ananya and Arjun, with six events, 250 invited guests, 184 confirmed attendees, actual expenses of 4,25,000 rupees, and 24 of 32 tasks complete."
    >
      <div className="workspace-window-bar">
        <span className="window-dots">
          <i />
          <i />
          <i />
        </span>
        <span>Example wedding workspace</span>
        <span className="window-bar-spacer" />
      </div>
      <div className="workspace-body">
        <div className="workspace-sidebar">
          <div className="workspace-couple">
            <strong>{exampleWedding.couple}</strong>
            <span>{exampleWedding.shortDate}</span>
          </div>
          <div className="workspace-navigation">
            {workspaceNavigation.map(({ label, icon: Icon }, index) => (
              <div
                className={index === 0 ? "workspace-navigation-active" : ""}
                key={label}
              >
                <Icon size={15} strokeWidth={1.75} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="workspace-main">
          <div className="workspace-heading">
            <div>
              <span className="mobile-workspace-label">
                Example wedding workspace
              </span>
              <strong className="mobile-couple-name">
                {exampleWedding.couple}
              </strong>
              <strong className="desktop-workspace-title">
                Wedding overview
              </strong>
              <span className="workspace-subtitle">
                Udaipur · Family workspace
              </span>
            </div>
            <span className="preview-badge preview-badge--champagne">
              <Clock3 size={12} />
              {exampleWedding.countdown}
            </span>
          </div>
          <div className="workspace-stats">
            <div className="workspace-stat">
              <span>
                <CalendarDays size={13} />
                Wedding events
              </span>
              <strong>6</strong>
            </div>
            <div className="workspace-stat">
              <span>
                <Users size={13} />
                Invited guests
              </span>
              <strong>250</strong>
              <small className="mobile-attendance">
                184 confirmed attendees
              </small>
            </div>
            <div className="workspace-stat workspace-attendance">
              <span>Confirmed attendance</span>
              <strong className="green-number">184</strong>
            </div>
            <div className="workspace-stat workspace-expenses">
              <div>
                <span>
                  <Wallet size={13} />
                  Total expenses
                </span>
                <strong>{exampleWedding.expenses}</strong>
              </div>
              <span className="preview-badge preview-badge--sage mobile-spending-label">
                Actual spending
              </span>
            </div>
          </div>
          <div className="workspace-progress">
            <div>
              <span>Completed tasks</span>
              <span>
                24 of 32 <span className="desktop-progress-percent">(75%)</span>
              </span>
            </div>
            <div className="preview-progress-track">
              <span />
            </div>
          </div>
          <div className="upcoming-events">
            <span className="upcoming-label">Upcoming ceremonies</span>
            <div className="upcoming-events-grid">
              {exampleWedding.ceremonies.map((event) => (
                <div className="upcoming-event" key={event.name}>
                  <span className="preview-badge preview-badge--champagne">
                    {event.date}
                  </span>
                  <strong>{event.name}</strong>
                  <span className="upcoming-event-details">
                    {event.time} · {event.venue}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EventsPreview() {
  return (
    <div
      className="mini-preview event-mini-preview"
      role="img"
      aria-label="Example ceremonies with separate schedules and invitation counts."
    >
      <div className="mini-event">
        <div>
          <strong>Sangeet Night</strong>
          <span>13 Feb · 7:30 PM · Grand Ballroom</span>
        </div>
        <span className="preview-badge preview-badge--champagne">
          180 guests
        </span>
      </div>
      <div className="mini-event">
        <div>
          <strong>Wedding Ceremony</strong>
          <span>14 Feb · 7:00 PM · Main Lawn</span>
        </div>
        <span className="preview-badge preview-badge--sage">250 guests</span>
      </div>
    </div>
  );
}

export function InvitationsPreview() {
  return (
    <div
      className="mini-preview invitation-mini-preview"
      role="img"
      aria-label="Example guest groups, showing Sharma Family attending and Meera and Vikram pending their overall RSVP."
    >
      <div className="mini-summary">
        <span>Overall RSVP</span>
        <span>42 pending</span>
      </div>
      <div className="mini-guest">
        <div>
          <strong>Sharma Family</strong>
          <span>4 guests · All ceremonies</span>
        </div>
        <span className="preview-badge preview-badge--sage">Attending</span>
      </div>
      <div className="mini-guest">
        <div>
          <strong>Meera &amp; Vikram</strong>
          <span>2 guests · Wedding &amp; Reception</span>
        </div>
        <span className="preview-badge preview-badge--champagne">Pending</span>
      </div>
    </div>
  );
}

export function ExpensesPreview() {
  return (
    <div
      className="mini-preview expense-mini-preview"
      role="img"
      aria-label="Example actual expenditure totals 4,25,000 rupees, including venue and catering, photography and decoration."
    >
      <div className="mini-spending-total">
        <span>Total recorded</span>
        <strong>{exampleWedding.expenses}</strong>
      </div>
      <div>
        <div className="expense-category">
          <span>Venue &amp; Catering</span>
          <span>₹2,40,000</span>
        </div>
        <div className="expense-bar">
          <span />
        </div>
      </div>
      <div>
        <div className="expense-category">
          <span>Photography &amp; Decor</span>
          <span>₹1,85,000</span>
        </div>
        <div className="expense-bar expense-bar--sage">
          <span />
        </div>
      </div>
    </div>
  );
}

export function FamilyPreview() {
  return (
    <div
      className="mini-preview family-mini-preview"
      role="img"
      aria-label="Example shared tasks assigned to family organizers, including confirming the florist and arranging airport pickups."
    >
      <div className="mini-task">
        <span className="task-check task-check--done">
          <Check size={12} />
        </span>
        <span className="task-done">Confirm florist</span>
        <span className="avatar avatar--sand">RK</span>
      </div>
      <div className="mini-task">
        <span className="task-check" />
        <span>Airport pickups</span>
        <span className="task-due">10 Feb</span>
        <span className="avatar avatar--sage">AM</span>
      </div>
    </div>
  );
}

export function WebsitePreview() {
  return (
    <div
      className="mini-preview website-mini-preview"
      role="img"
      aria-label="Example published wedding website for Ananya and Arjun on 14 February 2027 in Udaipur, with a ceremony schedule and YouTube livestream."
    >
      <div className="mini-website">
        <strong>{exampleWedding.couple}</strong>
        <span>{exampleWedding.date} · Udaipur</span>
        <div>
          <span className="mini-website-tab">Schedule</span>
          <span className="mini-livestream">
            <i />
            Livestream
          </span>
        </div>
      </div>
    </div>
  );
}

export function GalleryPreview() {
  return (
    <div
      className="mini-preview gallery-mini-preview"
      role="img"
      aria-label="Example private wedding photo gallery with a QR-sharing illustration."
    >
      <div className="gallery-tiles" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((tile) => (
          <span key={tile} />
        ))}
      </div>
      <div className="mini-qr">
        <QrCode size={29} strokeWidth={1.6} />
        <span>Scan to upload</span>
      </div>
    </div>
  );
}

export function GuestInvitationPreview() {
  return (
    <div
      className="guest-preview guest-invitation-preview"
      role="img"
      aria-label="Illustrative personalized invitation for Ananya and Arjun, including the guest's assigned Mehendi and Wedding ceremonies."
    >
      <span className="guest-preview-label">Personal invitation</span>
      <div className="guest-preview-inner">
        <span className="preview-badge preview-badge--champagne">
          You are invited
        </span>
        <strong className="guest-couple">{exampleWedding.couple}</strong>
        <p className="invitation-message">
          Together with their families, joyfully invite you to celebrate their
          wedding on {exampleWedding.date}.
        </p>
        <span className="mobile-invitation-date">
          12–14 February 2027 · Udaipur
        </span>
        <div className="guest-ceremony">
          <div>
            <strong>Mehendi</strong>
            <span>12 Feb · 2:00 PM</span>
          </div>
          <CalendarDays size={17} />
        </div>
        <div className="guest-ceremony">
          <div>
            <strong>Wedding</strong>
            <span>14 Feb · 7:00 PM</span>
          </div>
          <CalendarDays size={17} />
        </div>
        <span className="illustration-action illustration-action--primary">
          <span className="desktop-invitation-action">RSVP now</span>
          <span className="mobile-invitation-action">View schedule</span>
        </span>
      </div>
    </div>
  );
}

export function GuestRsvpPreview() {
  return (
    <div
      className="guest-preview guest-rsvp-preview"
      role="img"
      aria-label="Illustration of one overall RSVP for Sharma Family, with attendance choices and a group count of four guests."
    >
      <span className="guest-preview-label">Overall RSVP</span>
      <div className="guest-preview-inner">
        <strong className="guest-preview-title">Will you be joining us?</strong>
        <p>Please confirm your attendance for Sharma Family.</p>
        <div className="rsvp-option rsvp-option--selected">
          <span>Attending</span>
          <CircleCheck size={17} />
        </div>
        <div className="rsvp-option">
          <span>Not attending</span>
          <span className="empty-radio" />
        </div>
        <span className="rsvp-count-label">Number of guests attending</span>
        <div className="rsvp-count">
          <span>4 Guests</span>
          <ChevronDown size={16} />
        </div>
        <span className="illustration-action illustration-action--primary">
          Confirm RSVP
        </span>
      </div>
    </div>
  );
}

export function GuestGalleryPreview() {
  return (
    <div
      className="guest-preview guest-gallery-preview"
      role="img"
      aria-label="Illustration of a private wedding gallery. Guests can view photos and contribute when organizers enable uploads. The displayed QR symbol is an illustration."
    >
      <span className="guest-preview-label">Private photo gallery</span>
      <div className="guest-preview-inner">
        <div className="guest-gallery-heading">
          <div>
            <span>{exampleWedding.couple}</span>
            <strong className="guest-preview-title">
              Private wedding gallery
            </strong>
          </div>
          <QrCode size={25} />
        </div>
        <p>
          Guests scan the private gallery QR code to view photos and contribute
          when uploads are enabled.
        </p>
        <div className="gallery-tiles" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((tile) => (
            <span key={tile} />
          ))}
        </div>
        <span className="illustration-action">
          <ImagePlus size={18} />
          Upload photos
        </span>
      </div>
    </div>
  );
}

export const featurePreviews = {
  events: EventsPreview,
  invitations: InvitationsPreview,
  expenses: ExpensesPreview,
  family: FamilyPreview,
  website: WebsitePreview,
  gallery: GalleryPreview,
};

export const featureIcons = {
  events: CalendarDays,
  invitations: Users,
  expenses: Wallet,
  family: SquareCheckBig,
  website: Globe,
  gallery: Images,
};
