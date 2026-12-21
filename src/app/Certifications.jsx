import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import { pages } from "../data/pages.js";
import {
  CREDLY_CISCO_PROFILE,
  CREDLY_PROFILE,
  HOLOPIN_PROFILE,
  aws,
  cisco,
  counts,
  courses,
  googleCloud,
  hackathons,
  holopin,
  oracle,
  organised,
  otherEvents,
  total,
  unity,
} from "../data/certifications.js";

const filters = [
  { id: "all", label: "All", count: total },
  { id: "cert", label: "Certifications", count: counts.cert },
  { id: "badge", label: "Badges", count: counts.badge },
  { id: "course", label: "Courses", count: counts.course },
  { id: "event", label: "Hackathons", count: counts.event },
  { id: "organised", label: "Events", count: counts.organised },
];

// Shows the real certificate or badge when the item is hovered or focused.
function Preview({ src, badge = false }) {
  if (!src) return null;
  return (
    <span className={`cert-pv${badge ? " is-badge" : ""}`} aria-hidden="true">
      <img src={src} alt="" loading="lazy" />
    </span>
  );
}

function CertTag() {
  return <span className="cert-tag">Certificate</span>;
}

// A link that opens the certificate image, or a plain row if there isn't one.
function MaybeCert({ item, className, children }) {
  if (!item.certificate) return <div className={className}>{children}</div>;
  return (
    <a
      className={`cert ${className}`}
      href={item.certificate}
      target="_blank"
      rel="noreferrer"
    >
      {children}
      <Preview src={item.certificate} />
    </a>
  );
}

function ListRow({ item }) {
  return (
    <MaybeCert item={item} className="cert-row">
      <span>
        <strong>{item.name}</strong>
        {item.certificate && <CertTag />}
        <span className="cert-sub">{item.issuer}</span>
      </span>
      <span className="cert-when">{item.when}</span>
    </MaybeCert>
  );
}

function Chip({ item }) {
  return (
    <MaybeCert item={item} className="cert-chip">
      <strong>{item.name}</strong> <span className="cert-chip-sub">· {item.issuer}</span>
      {item.certificate && <CertTag />}
    </MaybeCert>
  );
}

function ProviderHead({ mark, markClass, name, sub, href }) {
  return (
    <div className="cert-provider">
      <div className="cert-provider-name">
        <span className={`cert-mark ${markClass}`} aria-hidden="true">
          {mark}
        </span>
        <div>
          <h2>{name}</h2>
          <p>{sub}</p>
        </div>
      </div>
      <a href={href} target="_blank" rel="noreferrer" className="cert-out">
        Credly <ArrowUpRight size={14} />
      </a>
    </div>
  );
}

export default function Certifications() {
  useDocumentTitle(pages.certifications.title, pages.certifications.description);
  const [filter, setFilter] = useState("all");
  const show = (id) => filter === "all" || filter === id;

  return (
    <main className="certs-page">
      <div className="container">
        <div className="bx-grid">
          <section className="tile span-4 certs-hero">
            <div>
              <h1 className="certs-title">Certifications and badges</h1>
              <p className="certs-intro">
                Cloud certifications, skill badges, courses, and the
                hackathons and events I've taken part in or helped organise.
                Hover over a badge or anything marked Certificate to see it.
              </p>
            </div>
            <div className="certs-filters" role="group" aria-label="Filter">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className="certs-filter"
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label} <span>{f.count}</span>
                </button>
              ))}
            </div>
          </section>

          {show("cert") && (
            <section className={`tile t-ink certs-oracle ${filter === "all" ? "span-3" : "span-4"}`}>
              <div className="certs-oracle-top">
                <img
                  src={oracle.badge}
                  alt="Oracle Cloud Infrastructure Certified Foundations Associate badge"
                  width="91"
                  height="96"
                />
                <span className="certs-newest">Newest · Dec 2026</span>
              </div>
              <div>
                <p className="tile-label">Certification · Oracle</p>
                <h2 className="certs-oracle-name">{oracle.name}</h2>
                <div className="certs-oracle-meta">
                  <span>Earned {oracle.earned}</span>
                  <span>Valid until {oracle.validUntil}</span>
                  <a href={oracle.verify} target="_blank" rel="noreferrer">
                    Verify on Oracle <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </section>
          )}

          {filter === "all" && (
            <section className="tile t-blue certs-total">
              <p className="tile-label">In total</p>
              <div>
                <p className="certs-total-number">{total}</p>
                <p>certificates and badges since 2020</p>
                <div className="certs-total-links">
                  <a href={CREDLY_PROFILE} target="_blank" rel="noreferrer">
                    Credly <ArrowUpRight size={14} />
                  </a>
                  <a href={CREDLY_CISCO_PROFILE} target="_blank" rel="noreferrer">
                    Credly (Cisco) <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </section>
          )}

          {show("badge") && (
            <>
              <section className="tile span-2 certs-gc">
                <ProviderHead
                  mark="GC"
                  markClass="is-gc"
                  name="Google Cloud"
                  sub="4 skill badges · Apr 2026"
                  href={CREDLY_PROFILE}
                />
                <ul className="certs-pairs">
                  {googleCloud.map((b) => (
                    <li key={b.name}>
                      <a className="cert cert-card" href={b.href} target="_blank" rel="noreferrer">
                        <img className="cert-thumb is-wide" src={b.badge} alt="" />
                        <span>{b.name}</span>
                        <Preview src={b.badge} badge />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="tile span-2 certs-aws">
                <ProviderHead
                  mark="AWS"
                  markClass="is-aws"
                  name="AWS Academy"
                  sub="4 graduate badges · Mar 2026"
                  href={CREDLY_PROFILE}
                />
                <ul className="certs-pairs">
                  {aws.map((b) => (
                    <li key={b.name}>
                      <a className="cert cert-card" href={b.certificate} target="_blank" rel="noreferrer">
                        <img className="cert-thumb" src={b.badge} alt="" />
                        <span>
                          {b.name}
                          <CertTag />
                        </span>
                        <Preview src={b.certificate} />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="tile span-2 certs-cisco">
                <div className="cert-provider">
                  <p className="tile-label">Cisco Networking Academy · {cisco.length}</p>
                  <a href={CREDLY_CISCO_PROFILE} target="_blank" rel="noreferrer" className="cert-out">
                    Credly <ArrowUpRight size={14} />
                  </a>
                </div>
                <div className="certs-cisco-grid">
                  {cisco.map((c) =>
                    c.href ? (
                      <a key={c.name} className="cert-box" href={c.href} target="_blank" rel="noreferrer">
                        <img src={c.badge} alt={`${c.name} badge`} className="cert-box-badge" />
                        <span>
                          <strong>{c.name}</strong>
                          <span className="cert-sub">{c.when}</span>
                        </span>
                      </a>
                    ) : (
                      <a key={c.name} className="cert cert-box" href={c.certificate} target="_blank" rel="noreferrer">
                        <img src={c.certificate} alt="" className="cert-box-doc" />
                        <span>
                          <strong>{c.name}</strong>
                          <CertTag />
                          <span className="cert-sub">{c.when}</span>
                        </span>
                        <Preview src={c.certificate} />
                      </a>
                    )
                  )}
                </div>
              </section>

              <section className="tile certs-unity">
                <p className="tile-label">Unity Technologies</p>
                <a href={unity.href} target="_blank" rel="noreferrer" className="certs-unity-link">
                  <img src={unity.badge} alt="Unity Essentials badge" width="84" height="95" />
                  <strong>{unity.name}</strong>
                  <span className="cert-sub">{unity.when}</span>
                </a>
              </section>

              <section className="tile t-lilac certs-holopin">
                <p className="tile-label">Open source · Holopin</p>
                <a href={HOLOPIN_PROFILE} target="_blank" rel="noreferrer" className="certs-holopin-link">
                  <span className="certs-holopin-badges">
                    {holopin.map((b) => (
                      <img key={b.name} src={b.badge} alt={`${b.name} badge`} width="72" height="72" />
                    ))}
                  </span>
                  <strong>Hacktoberfest 2023 and DigitalOcean Hacktoberfest badges</strong>
                  <span className="cert-sub">Oct 2023</span>
                </a>
              </section>
            </>
          )}

          {show("course") && (
            <section className="tile span-2 certs-list">
              <h2>Courses and simulations</h2>
              <div>
                {courses.map((c) => (
                  <ListRow key={c.name} item={c} />
                ))}
              </div>
            </section>
          )}

          {show("event") && (
            <section className="tile span-2 t-navy certs-list">
              <h2>Hackathons and competitions</h2>
              <div>
                {hackathons.map((c) => (
                  <ListRow key={c.name} item={c} />
                ))}
              </div>
            </section>
          )}

          {show("organised") && (
            <>
              <section className="tile span-2 t-green certs-chips">
                <h2>Events I helped organise</h2>
                <div>
                  {organised.map((c) => (
                    <Chip key={c.name} item={c} />
                  ))}
                </div>
              </section>
              <section className="tile span-2 t-butter certs-chips">
                <h2>MUNs, workshops and programmes</h2>
                <div>
                  {otherEvents.map((c) => (
                    <Chip key={c.name} item={c} />
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
