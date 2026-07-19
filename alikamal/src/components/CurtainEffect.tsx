"use client";

import { useState, useEffect } from "react";

export default function LabDoorEffect() {
  const [doorState, setDoorState] = useState<"idle" | "spinning" | "unlocked" | "opening" | "fade" | "done">("idle");

  useEffect(() => {
    // Sequence timings
    const s1 = setTimeout(() => setDoorState("spinning"), 500); // 0.5s pause
    const s2 = setTimeout(() => setDoorState("unlocked"), 3000); // 2.5s spinning
    const s3 = setTimeout(() => setDoorState("opening"), 3800); // 0.8s unlocked glow
    const s4 = setTimeout(() => setDoorState("fade"), 5800); // 2s doors sliding
    const s5 = setTimeout(() => setDoorState("done"), 6300); // 0.5s fade out

    return () => {
      clearTimeout(s1);
      clearTimeout(s2);
      clearTimeout(s3);
      clearTimeout(s4);
      clearTimeout(s5);
    };
  }, []);

  if (doorState === "done") return null;

  return (
    <div className={`lab-door-container state-${doorState}`} style={{ pointerEvents: doorState === "fade" || doorState === "opening" ? "none" : "auto" }}>
      {/* LEFT DOOR PANEL */}
      <div className="lab-door-panel lab-left">
        <div className="bg-grid"></div>
        
        {/* Top Header */}
        <div className="ui-header-left">
          <div className="ui-header-text">ÉTAT DU SYSTÈME</div>
          <div className="ui-header-bar">
            <div className="ui-header-line"></div>
            <div className="ui-dot status-dot left-dot"></div>
          </div>
        </div>

        {/* Security Logs Panel */}
        <div className="ui-panel ui-panel-left">
          <div className="panel-title">
            JOURNAUX DE SÉCURITÉ<br/>
            <span className="text-muted">[EN TEMPS RÉEL]</span>
          </div>
          <div className="panel-logs">
            <p><span className="log-time">02:14:55</span><br/>REQUÊTE D'ACCÈS DU PORT 7</p>
            <p><span className="log-time">02:15:02</span><br/>PARE-FEU ACTIF</p>
            <p><span className="log-time">02:15:10</span><br/>VÉRIFICATION DE L'INTÉGRITÉ DU NOYAU</p>
            <p><span className="log-time">02:15:20</span><br/>ÉTAT DE LA CHENILLE <span className="text-green">[ACTIF]</span></p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="ui-bottom-left">
          <div className="ui-bottom-bar"></div>
        </div>

        {/* Bottom Left Badge */}
        <div className="ui-badge">
          <div className="badge-icon">N</div>
          <div className="badge-text">CONFORMITÉ NIST v2.4</div>
        </div>

        {/* Left Half of Central Lock */}
        <div className="lock-half-container left-lock">
          <div className="lock-assembly">
            <div className="lock-ring ring-outer"></div>
            <div className="lock-ring ring-gear"></div>
            <div className="lock-ring ring-inner"></div>
            <div className="lock-core">
              <div className="eye-left"></div>
            </div>
            <div className="lock-bracket">
              <div className="arrow-left"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* RIGHT DOOR PANEL */}
      <div className="lab-door-panel lab-right">
        <div className="bg-grid"></div>

        {/* Top Header */}
        <div className="ui-header-right">
          <div className="ui-header-text text-green">[NORMAL]</div>
          <div className="ui-header-bar">
            <div className="ui-dot status-dot right-dot"></div>
            <div className="ui-header-line"></div>
          </div>
        </div>

        {/* Diagnostics Panel */}
        <div className="ui-panel ui-panel-right">
          <div className="panel-title">DIAGNOSTICS SYSTÈME</div>
          <div className="panel-graph">
            <div className="graph-label">THROUGHPUT DU DONNÉA</div>
            <svg className="sine-wave-svg" viewBox="0 0 200 40">
              <polyline points="0,20 10,20 15,10 20,30 25,20 30,25 35,15 50,20 55,5 65,35 70,20 80,30 85,15 100,20 105,5 110,35 115,15 125,30 130,20 150,20 155,10 160,30 170,15 180,25 185,20 200,20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="panel-logs text-small">
            <p>AUTHENTIFICATION EN COURS [NODE1]</p>
            <p>DATAS: 056 A/E [CMDFFE]</p>
            <p>DÉTECTION DE CONFLIT SUR PARE-FEU [ARRETÉ]</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="ui-bottom-right">
          <div className="ui-bottom-status text-red">
            <div className="ui-dot red-dot"></div> CONNEXION EN ATTENTE
          </div>
          <div className="ui-bottom-bar"></div>
        </div>

        {/* Right Half of Central Lock */}
        <div className="lock-half-container right-lock">
          <div className="lock-assembly">
            <div className="lock-ring ring-outer"></div>
            <div className="lock-ring ring-gear"></div>
            <div className="lock-ring ring-inner"></div>
            <div className="lock-core">
              <div className="eye-right"></div>
            </div>
            <div className="lock-bracket">
              <div className="arrow-right"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
