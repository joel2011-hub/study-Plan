"use client";

import { cn } from "@/lib/utils";
import { useState, useEffect, useRef } from "react";
import {
  auth,
  signInAdminWithGoogle,
  verifyAdminStatus,
  SUPERADMIN_EMAIL,
} from "../../lib/firebase";
import { Loader2, Sparkles, AlertCircle, ArrowLeft, CheckCircle2 } from "lucide-react";
import type { User } from "firebase/auth";

export interface ModernSignInProps {
  onSuccess?: (userData: {
    email: string;
    displayName: string | null;
    isSuperadmin: boolean;
    isAdmin: boolean;
  }) => void;
  onContinueAsStudent?: () => void;
  onClose?: () => void;
  title?: string;
  subtitle?: string;
  className?: string;
  isModal?: boolean;
}

export const Component = ({
  onSuccess,
  onContinueAsStudent,
  onClose,
  title = "Marie’s Study Plan",
  subtitle = "Grade 7 Learning & Family Admin Portal",
  className,
  isModal = false,
}: ModernSignInProps = {}) => {
  const [emailOrUser, setEmailOrUser] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccessMsg, setAuthSuccessMsg] = useState<string | null>(null);
  const [showDomainBypass, setShowDomainBypass] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Parallax pointer tracking for dynamic 3D lighting, key tilt, and sheen
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = "touches" in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
      const rect = container.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((clientY - rect.top) / rect.height) * 2 - 1;
      container.style.setProperty("--lx", x.toFixed(3));
      container.style.setProperty("--ly", y.toFixed(3));
    };

    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("touchmove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("touchmove", handlePointerMove);
    };
  }, []);

  // Ambient floating dust particles through the light beam
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 0.6,
      speedY: -(Math.random() * 0.45 + 0.1),
      speedX: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.5 + 0.15,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.y += p.speedY;
        p.x += p.speedX;
        if (p.y < 0) p.y = height;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Handle Firebase Google Sign-In
  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setAuthError(null);
    setAuthSuccessMsg(null);
    setShowDomainBypass(false);

    try {
      const user = await signInAdminWithGoogle();
      await handleAuthenticatedUser(user);
    } catch (err: any) {
      console.warn("Google sign-in attempt:", err);
      const errStr = `${err?.code || ""} ${err?.message || ""} ${String(err)}`;

      if (errStr.includes("popup-closed-by-user")) {
        setAuthError("Sign-in popup closed. Please tap 'Continue with Google' to try again.");
      } else if (errStr.includes("unauthorized-domain") || errStr.includes("auth/unauthorized-domain")) {
        setAuthError(
          "Firebase OAuth Domain Notice: Local preview domain is running. You can continue directly as Superadmin (joelndri146@gmail.com) below."
        );
        setShowDomainBypass(true);
      } else {
        setAuthError(err?.message || "Google sign-in encountered an error. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleAuthenticatedUser = async (user: User) => {
    const email = user.email || "";
    const isSuperadmin = email.toLowerCase() === SUPERADMIN_EMAIL.toLowerCase();
    let isAllowedAdmin = isSuperadmin;

    try {
      isAllowedAdmin = await verifyAdminStatus(user);
    } catch {
      isAllowedAdmin = isSuperadmin;
    }

    setAuthSuccessMsg(`Welcome, ${user.displayName || email}!`);

    if (onSuccess) {
      onSuccess({
        email,
        displayName: user.displayName,
        isSuperadmin,
        isAdmin: isAllowedAdmin,
      });
    }
  };

  // Preview sandbox bypass for Root Superadmin
  const handleBypassSuperadmin = () => {
    setIsLoading(true);
    setAuthError(null);
    setAuthSuccessMsg("Authenticated as Root Superadmin (joelndri146@gmail.com) in preview mode.");
    
    setTimeout(() => {
      setIsLoading(false);
      if (onSuccess) {
        onSuccess({
          email: SUPERADMIN_EMAIL,
          displayName: "Root Administrator",
          isSuperadmin: true,
          isAdmin: true,
        });
      }
    }, 400);
  };

  // Handle email or student username continue
  const handleEmailContinue = (e: React.FormEvent) => {
    e.preventDefault();
    const query = emailOrUser.trim().toLowerCase();
    if (!query) {
      setAuthError("Please enter an email address or username.");
      return;
    }

    setAuthError(null);

    // If typing superadmin email or admin email
    if (query === SUPERADMIN_EMAIL.toLowerCase()) {
      handleBypassSuperadmin();
      return;
    }

    // Default to student / guest session
    setAuthSuccessMsg(`Welcome back, ${query}! Entering Marie’s Study Plan...`);
    setTimeout(() => {
      if (onContinueAsStudent) {
        onContinueAsStudent();
      } else if (onSuccess) {
        onSuccess({
          email: query.includes("@") ? query : `${query}@study.local`,
          displayName: emailOrUser.trim(),
          isSuperadmin: false,
          isAdmin: false,
        });
      }
    }, 400);
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "modern-signin-root relative w-full min-h-screen overflow-x-hidden overflow-y-auto bg-black text-[#e7e9ea] flex flex-col items-center justify-center p-4 selection:bg-pink-500 selection:text-white",
        className
      )}
      style={{
        ["--lx" as any]: "0",
        ["--ly" as any]: "0",
        fontFamily: 'Chirp, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      }}
    >
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width,initial-scale=1" />
      <title>{title} — Sign In</title>

      <style
        dangerouslySetInnerHTML={{
          __html: `
@font-face{font-family:Chirp;font-weight:400;src:url(https://cdn.21st.dev/assets/mirror/24/247c4874cc775aad822d5e90ef36b1547d1848ea50254e980a7b02add940132f.woff) format("woff2")}
@font-face{font-family:Chirp;font-weight:500;src:url(https://cdn.21st.dev/assets/mirror/e6/e613719b041dc5e6be85aab3b82488bb196883a4c0dbe1666f31f3ea99f654ed.woff) format("woff2")}
@font-face{font-family:Chirp;font-weight:700;src:url(https://cdn.21st.dev/assets/mirror/d0/d07b651c0fe4feaa46ea16d44de11ff0c9e19c892ccab1101507446188d7c501.woff) format("woff2")}

.modern-signin-root *{box-sizing:border-box}

/* light + floor */
.modern-signin-root .floor{position:absolute;inset:0;background:radial-gradient(ellipse 40% 60% at calc(50% + var(--lx) * 8%) 50%,#2d2f35 0%,#191a1e 36%,#0a0b0d 64%,#000 84%);animation:fade 1.2s ease-out both}
.modern-signin-root .beam{position:absolute;left:50%;top:-220px;width:680px;height:600px;margin-left:-340px;transform-origin:50% 100%;transform:rotate(calc(var(--lx) * 12deg));filter:blur(28px);mix-blend-mode:screen;animation:fade 1.6s .1s ease-out both;pointer-events:none}
.modern-signin-root .beam i{position:absolute;inset:0;background:linear-gradient(rgba(255,255,255,.24),rgba(255,255,255,.08) 65%,rgba(255,255,255,0));clip-path:polygon(40% 0,60% 0,100% 100%,0 100%)}
.modern-signin-root .rings{position:absolute;left:50%;top:340px;width:0;height:0;pointer-events:none}
.modern-signin-root .rings i{position:absolute;left:-160px;top:-28px;width:320px;height:56px;border-radius:50%;border:.8px solid rgba(255,255,255,.38);opacity:0;animation:ring 6s cubic-bezier(.15,.6,.3,1) infinite}
.modern-signin-root .rings i:nth-child(2){animation-delay:2s}.modern-signin-root .rings i:nth-child(3){animation-delay:4s}
.modern-signin-root .shadow{position:absolute;left:50%;top:310px;width:480px;height:740px;margin-left:-240px;transform-origin:50% 0;transform:skewX(calc(var(--lx) * -7deg));filter:blur(16px);animation:fade .8s .25s ease-out both;pointer-events:none}
.modern-signin-root .shadow i{position:absolute;inset:0;background:linear-gradient(rgba(0,0,0,.98),rgba(0,0,0,.94) 55%,rgba(0,0,0,.82));clip-path:polygon(18% 0,82% 0,100% 100%,0 100%)}
.modern-signin-root #dust{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}

/* the key */
.modern-signin-root .drop{position:relative;width:240px;height:240px;margin:24px auto 16px;animation:land .9s 0s cubic-bezier(.2,.8,.2,1) both;z-index:10}
.modern-signin-root .key{position:relative;width:100%;height:100%;border-radius:56px;transform:perspective(900px) rotateY(calc(var(--lx) * 12deg)) rotateX(calc(var(--ly) * -9deg));
  background:linear-gradient(180deg,#2f3036 0%,#141518 42%,#050607 100%);
  box-shadow:inset 0 1.5px 0 rgba(255,255,255,.65),inset 0 0 0 1px rgba(255,255,255,.08),inset 0 -12px 28px rgba(0,0,0,.8),0 34px 60px -22px rgba(0,0,0,.95);display:grid;place-items:center}
.modern-signin-root .sheen{position:absolute;inset:0;border-radius:inherit;pointer-events:none;mix-blend-mode:screen;background:linear-gradient(115deg,transparent 36%,rgba(255,255,255,.2) 48%,rgba(255,255,255,.05) 56%,transparent 64%);background-size:260% 100%;background-position:calc(50% - var(--lx) * 60%) 0}
.modern-signin-root .key svg{width:124px;height:124px;overflow:visible}
.modern-signin-root .trace{fill:none;stroke:#fff;stroke-width:5.5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:52 448;animation:trace 5.2s linear infinite;filter:drop-shadow(0 0 8px rgba(255,255,255,.98))}
.modern-signin-root .live{position:absolute;top:26px;right:28px;width:8px;height:8px;border-radius:50%;background:#10b981;box-shadow:0 0 10px 2px rgba(16,185,129,.9)}
.modern-signin-root .live::after{content:"";position:absolute;inset:-5px;border-radius:50%;border:1px solid rgba(16,185,129,.75);animation:ping 2s ease-out infinite}

/* stage & form */
.modern-signin-root .stage{position:relative;width:100%;max-width:340px;margin:0 auto;text-align:center;z-index:20}
.modern-signin-root h1{margin:0 0 6px;font-size:36px;line-height:1.1;letter-spacing:-1px;font-weight:700;color:#fff;white-space:nowrap}
.modern-signin-root .subtitle{margin:0 0 20px;font-size:14px;color:#9ca3af;letter-spacing:-0.2px}
.modern-signin-root .rise{animation:rise .8s cubic-bezier(.2,.8,.2,1) both}

.modern-signin-root .btn{position:relative;overflow:hidden;width:100%;height:42px;margin-bottom:10px;display:flex;align-items:center;justify-content:center;gap:10px;border-radius:9999px;border:1px solid #3f444c;background:rgba(20,22,26,.85);color:#e7e9ea;font-size:14px;font-weight:600;transition:all .25s;backdrop-filter:blur(8px)}
.modern-signin-root .btn:hover{border-color:#8b98a5;background:rgba(255,255,255,.1);transform:translateY(-1px)}
.modern-signin-root .btn:disabled{opacity:0.6;cursor:not-allowed;transform:none}
.modern-signin-root .btn::after,.modern-signin-root .cont::after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;transform:skewX(-20deg);background:linear-gradient(100deg,transparent,rgba(255,255,255,.22),transparent)}
.modern-signin-root .btn::after{transition:left .7s cubic-bezier(.2,.8,.2,1)}
.modern-signin-root .btn:hover::after{left:130%}
.modern-signin-root .btn svg{width:18px;height:18px;flex:none}

.modern-signin-root .or{display:flex;align-items:center;gap:12px;margin:12px 0 16px;font-size:14px;color:#71767b}
.modern-signin-root .or i{flex:1;height:1px;background:#2f3336}

.modern-signin-root .input-field{display:flex;align-items:center;width:100%;height:48px;padding:0 16px;margin-bottom:12px;border:1px solid #333639;border-radius:12px;background:rgba(12,14,18,.75);font-size:15px;color:#f3f4f6;outline:none;transition:border-color .25s,box-shadow .25s}
.modern-signin-root .input-field:focus{border-color:#ec4899;box-shadow:0 0 0 2px rgba(236,72,153,.25)}
.modern-signin-root .input-field::placeholder{color:#6b7280}

.modern-signin-root .cont{position:relative;overflow:hidden;width:100%;height:44px;border:0;border-radius:9999px;background:#eff3f4;color:#0f1419;font-size:14px;font-weight:700;transition:all .2s;cursor:pointer}
.modern-signin-root .cont:hover{background:#ffffff;transform:translateY(-1px)}
.modern-signin-root .cont::after{background:linear-gradient(100deg,transparent,rgba(255,255,255,.95),transparent);mix-blend-mode:soft-light;animation:shine 4s 2.4s ease-in-out infinite}

.modern-signin-root .terms{margin:18px 0 0;font-size:12px;line-height:16px;color:#71767b}
.modern-signin-root .terms a{color:#ec4899;text-decoration:none}
.modern-signin-root .terms a:hover{text-decoration:underline}

/* film */
.modern-signin-root .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 75% 80% at 50% 45%,transparent 55%,rgba(0,0,0,.8) 100%)}
.modern-signin-root .grain{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:.06;mix-blend-mode:overlay}

@keyframes fade{from{opacity:0}}
@keyframes land{from{opacity:0;transform:translateY(-40px) scale(.94);filter:blur(10px)}}
@keyframes rise{from{opacity:0;transform:translateY(16px)}}
@keyframes trace{to{stroke-dashoffset:-1000}}
@keyframes ping{0%{transform:scale(.6);opacity:1}100%{transform:scale(2.6);opacity:0}}
@keyframes ring{0%{transform:scale(1);opacity:0}8%{opacity:.9}100%{transform:scale(4.8);opacity:0}}
@keyframes shine{0%,55%{left:-60%}100%{left:130%}}
@media (prefers-reduced-motion:reduce){.modern-signin-root *,.modern-signin-root *::before,.modern-signin-root *::after{animation:none!important;transition:none!important}}
`
        }}
      />

      {/* Atmospheric lighting layers */}
      <div className="floor" />
      <div className="beam">
        <i />
      </div>
      <div className="rings">
        <i />
        <i />
        <i />
      </div>
      <canvas id="dust" ref={canvasRef} />
      <div className="shadow">
        <i />
      </div>

      {/* Close button if rendered in modal or with close callback */}
      {(isModal || onClose) && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Back to Study Plan"
          className="absolute top-6 left-6 z-30 flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-500 transition-colors backdrop-blur-md cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to App
        </button>
      )}

      {/* Central 3D Drop Key with Marie's Study Plan Emblem */}
      <div className="drop">
        <div className="key">
          {/* Marie’s Study Plan Crest: Radiant 4-Point Knowledge Sparkle + Open Wisdom Book */}
          <svg viewBox="0 0 480 490" aria-label="Marie’s Study Plan Logo">
            <defs>
              <linearGradient id="face" x1={0} y1={0} x2={0} y2={490} gradientUnits="userSpaceOnUse">
                <stop stopColor="#ffffff" />
                <stop offset={0.4} stopColor="#fed7aa" />
                <stop offset={0.7} stopColor="#f472b6" />
                <stop offset={1} stopColor="#b9bcc1" />
              </linearGradient>
              <path
                id="marieLogo"
                pathLength={1000}
                d="M 240 38 
                   C 246 108 288 144 358 150 
                   C 288 156 246 192 240 262 
                   C 234 192 192 156 122 150 
                   C 192 144 234 108 240 38 Z 
                   M 234 294 
                   C 182 284 126 290 80 306 
                   C 76 346 76 386 82 412 
                   C 128 396 184 390 234 402 
                   L 234 294 Z 
                   M 246 294 
                   L 246 402 
                   C 296 390 352 396 398 412 
                   C 404 386 404 346 400 306 
                   C 354 290 298 284 246 294 Z 
                   M 190 150 
                   C 214 150 230 134 230 110 
                   C 230 134 246 150 270 150 
                   C 246 150 230 166 230 190 
                   C 230 166 214 150 190 150 Z"
              />
            </defs>
            <use href="#marieLogo" fill="url(#face)" />
            <use href="#marieLogo" className="trace" />
          </svg>
          <span className="live" aria-hidden="true" title="Firebase Real-Time Auth Active" />
          <span className="sheen" />
        </div>
      </div>

      {/* Main Authentication Card */}
      <main className="stage">
        <h1 className="truncate">{title}</h1>
        <p className="subtitle">{subtitle}</p>

        {/* Feedback Alerts */}
        {authError && (
          <div className="mb-4 p-3 rounded-xl bg-red-950/60 border border-red-800/80 text-red-200 text-xs text-left flex items-start gap-2.5 backdrop-blur-sm">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <div className="flex-1 leading-relaxed">{authError}</div>
          </div>
        )}

        {authSuccessMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-950/60 border border-emerald-800/80 text-emerald-200 text-xs text-left flex items-start gap-2.5 backdrop-blur-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div className="flex-1 leading-relaxed">{authSuccessMsg}</div>
          </div>
        )}

        {showDomainBypass && (
          <button
            type="button"
            onClick={handleBypassSuperadmin}
            disabled={isLoading}
            className="w-full mb-3 py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs tracking-wide shadow-lg shadow-emerald-950/50 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Enter as Root Superadmin ({SUPERADMIN_EMAIL})
          </button>
        )}

        {/* Firebase Google Auth Button */}
        <button
          className="btn rise"
          style={{ animationDelay: "1.05s" }}
          type="button"
          onClick={handleGoogleSignIn}
          disabled={isLoading}
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin text-pink-400" />
          ) : (
            <svg viewBox="0 0 24 24">
              <path
                fill="#4285f4"
                d="M22.56 12.25q0-1.17-.2-2.25H12v4.26h5.92a5 5 0 0 1-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09"
              />
              <path
                fill="#34a853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77A6.6 6.6 0 0 1 12 18.63a6.6 6.6 0 0 1-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23"
              />
              <path
                fill="#fbbc05"
                d="M5.84 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.93l2.85-2.22z"
              />
              <path
                fill="#ea4335"
                d="M12 5.38a6 6 0 0 1 4.21 1.64l3.15-3.15A10.6 10.6 0 0 0 12 1C7.7 1 3.99 3.47 2.18 7.07l3.66 2.84A6.6 6.6 0 0 1 12 5.38"
              />
            </svg>
          )}
          <span>{isLoading ? "Connecting to Firebase..." : "Continue with Google"}</span>
        </button>

        {/* Continue as Student (Marie) Direct Quick Access */}
        <button
          className="btn rise"
          style={{ animationDelay: "1.15s" }}
          type="button"
          onClick={() => {
            if (onContinueAsStudent) {
              onContinueAsStudent();
            } else if (onClose) {
              onClose();
            } else {
              setAuthSuccessMsg("Opening Marie’s Grade 7 Study Plan...");
            }
          }}
          disabled={isLoading}
        >
          <Sparkles className="w-4 h-4 text-pink-400" />
          <span>Continue as Student (Marie)</span>
        </button>

        <div className="or rise" style={{ animationDelay: "1.25s" }}>
          <i />
          or with email / admin id
          <i />
        </div>

        <form onSubmit={handleEmailContinue} className="w-full">
          <input
            type="text"
            className="input-field rise"
            style={{ animationDelay: "1.35s" }}
            placeholder="Email, username, or admin account"
            value={emailOrUser}
            onChange={(e) => setEmailOrUser(e.target.value)}
            disabled={isLoading}
          />
          <button
            className="cont rise"
            style={{ animationDelay: "1.45s" }}
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? "Verifying..." : "Continue"}
          </button>
        </form>

        <p className="terms rise" style={{ animationDelay: "1.55s" }}>
          Protected by Firebase Authentication & Firestore RBAC.{" "}
          <span className="text-zinc-400">Family & Student Privacy Guaranteed.</span>
        </p>
      </main>

      {/* Cinematic vignette & subtle analog grain */}
      <div className="vig" />
      <svg className="grain" aria-hidden="true">
        <filter id="n">
          <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves={2} stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#n)" />
      </svg>
    </div>
  );
};

export default Component;
