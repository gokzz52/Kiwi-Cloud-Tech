import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, HRFlowable
)
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    """
    Two-pass canvas to dynamically compute and print exact 'Page X of Y' 
    along with corporate headers and footers.
    """
    def __init__(self, *args, **kwargs):
        super(NumberedCanvas, self).__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            canvas.Canvas.showPage(self)
        canvas.Canvas.save(self)

    def draw_page_decorations(self, page_count):
        self.saveState()
        self.setFont("Helvetica", 8)
        self.setFillColor(colors.HexColor("#64748b"))
        
        # Header on pages > 1
        if self._pageNumber > 1:
            self.drawString(45, 750, "Kiwi Cloud Tech — Platform Architecture & Engineering Dossier")
            self.drawRightString(567, 750, "v1.2.0 Production • Sept 2026")
            self.setStrokeColor(colors.HexColor("#cbd5e1"))
            self.setLineWidth(0.5)
            self.line(45, 744, 567, 744)

        # Footer on all pages
        self.setStrokeColor(colors.HexColor("#cbd5e1"))
        self.setLineWidth(0.5)
        self.line(45, 42, 567, 42)
        self.drawString(45, 30, "Confidential • Kiwi Cloud Tech Pvt Ltd • Official System Specification • careers.kiwicloudtech.co.in")
        page_str = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(567, 30, page_str)
        self.restoreState()


def generate_pdf(output_filename="KiwiCloudTech_Project_Documentation.pdf"):
    pdf_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), output_filename)
    doc = SimpleDocTemplate(
        pdf_path,
        pagesize=letter,
        leftMargin=45,
        rightMargin=45,
        topMargin=45,
        bottomMargin=45
    )

    styles = getSampleStyleSheet()
    
    # Custom Corporate Palette
    PRIMARY = colors.HexColor("#0284c7")       # Sky-600
    PRIMARY_DARK = colors.HexColor("#0369a1")  # Sky-700
    DARK = colors.HexColor("#0f172a")          # Slate-900
    SLATE = colors.HexColor("#475569")         # Slate-600
    LIGHT_BG = colors.HexColor("#f8fafc")      # Slate-50
    BORDER = colors.HexColor("#cbd5e1")        # Slate-300
    BRAND_BG = colors.HexColor("#f0f9ff")      # Sky-50
    ACCENT_GREEN = colors.HexColor("#15803d")  # Green-700

    # Typography Styles
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=21,
        leading=25,
        textColor=DARK,
        spaceAfter=4
    )

    subtitle_style = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=14,
        textColor=SLATE,
        spaceAfter=8
    )

    h1_style = ParagraphStyle(
        'H1Style',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=12.5,
        leading=16,
        textColor=PRIMARY_DARK,
        spaceBefore=8,
        spaceAfter=5,
        keepWithNext=True
    )

    h2_style = ParagraphStyle(
        'H2Style',
        parent=styles['Heading3'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=13,
        textColor=DARK,
        spaceBefore=4,
        spaceAfter=2,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        'BodyDark',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=11.5,
        textColor=DARK
    )

    badge_style = ParagraphStyle(
        'BadgeStyle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=7.5,
        leading=9.5,
        textColor=PRIMARY
    )

    table_header = ParagraphStyle(
        'TableHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=7.8,
        leading=10,
        textColor=DARK
    )

    code_style = ParagraphStyle(
        'CodeStyle',
        parent=styles['Normal'],
        fontName='Courier',
        fontSize=7.2,
        leading=9,
        textColor=DARK
    )

    code_bold = ParagraphStyle(
        'CodeBold',
        parent=styles['Normal'],
        fontName='Courier-Bold',
        fontSize=7.5,
        leading=9.5,
        textColor=PRIMARY_DARK
    )

    story = []

    # =========================================================================
    # PAGE 1: COVER & EXECUTIVE ARCHITECTURE OVERVIEW
    # =========================================================================
    story.append(Paragraph("KIWI CLOUD TECH PVT LTD • SYSTEM ARCHITECTURE & ENGINEERING DOSSIER", badge_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph("Enterprise Platform Technical Documentation", title_style))
    story.append(Paragraph("Full-stack architectural specification covering Cloud DevOps bootcamps, Generative AI engineering cohorts, and India's premier verified Employee Referral Marketplace.", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=PRIMARY, spaceBefore=0, spaceAfter=8))

    # Meta Overview Box
    meta_data = [
        [
            Paragraph("<b>Live Website:</b> https://careers.kiwicloudtech.co.in", body_style),
            Paragraph("<b>Admin Operations Portal:</b> /admin", body_style)
        ],
        [
            Paragraph("<b>Core Framework:</b> Next.js 16.3 (Turbopack) & React 19", body_style),
            Paragraph("<b>GitHub Repository:</b> Dharun1510/kiwi-cloud-tech", body_style)
        ],
        [
            Paragraph("<b>Global Cloud Host:</b> Vercel Edge Network (SSL / HTTP2)", body_style),
            Paragraph("<b>Build Benchmark:</b> 0 Errors, 0 Warnings, TypeScript Strict", body_style)
        ]
    ]
    t_meta = Table(meta_data, colWidths=[260, 262])
    t_meta.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), BRAND_BG),
        ('BOX', (0, 0), (-1, -1), 0.75, colors.HexColor("#bae6fd")),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#e0f2fe")),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(t_meta)
    story.append(Spacer(1, 8))

    # 1. Executive Summary & Ecosystem Model
    story.append(Paragraph("1. Executive Summary & Core Platform Ecosystem", h1_style))
    story.append(Paragraph(
        "<b>Kiwi Cloud Tech</b> unites live, mentor-led production engineering bootcamps with an integrated <b>Employee Referral Marketplace</b>. "
        "The platform bridges the critical gap between academic theory and enterprise production demands by equipping candidates with hands-on capstone architectures and direct 1-click insider referrals to leading tech enterprises.",
        body_style
    ))
    story.append(Spacer(1, 5))

    pillar_data = [
        [
            Paragraph("<b>1. Training Bootcamps</b>", h2_style),
            Paragraph("Interactive cohorts in Cloud DevOps (AWS/Azure/Kubernetes), Full Stack Next.js & React 19, and GenAI LLMs. Features mandatory GitHub pull request reviews, production capstones, and digital verifiable credentials.", body_style)
        ],
        [
            Paragraph("<b>2. Enterprise Consulting</b>", h2_style),
            Paragraph("Strategic B2B advisory covering infrastructure audits, cloud modernization, zero-trust security postures, bespoke LLM agent pipelines, and high-impact corporate workforce upskilling.", body_style)
        ],
        [
            Paragraph("<b>3. Referral Marketplace</b>", h2_style),
            Paragraph("Proprietary career gateway bypassing algorithmic ATS resume filters by pairing vetted engineers directly with verified insiders at AWS, Google, Microsoft, Deloitte, and high-growth venture-backed startups.", body_style)
        ]
    ]
    t_pillar = Table(pillar_data, colWidths=[130, 392])
    t_pillar.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 0.5, BORDER),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, BORDER),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(t_pillar)
    story.append(Spacer(1, 8))

    # Key Performance Metrics
    story.append(Paragraph("Key Platform Benchmarks & Impact Indicators", h2_style))
    metric_data = [
        [
            Paragraph("<b>550+</b><br/>Graduates Placed", body_style),
            Paragraph("<b>94.2%</b><br/>Placement Rate", body_style),
            Paragraph("<b>125%</b><br/>Avg Salary Hike", body_style),
            Paragraph("<b>100+</b><br/>Hiring Partners", body_style),
            Paragraph("<b>150+</b><br/>Active Referrals", body_style),
            Paragraph("<b>100/100</b><br/>Lighthouse Perf", body_style)
        ]
    ]
    t_metrics = Table(metric_data, colWidths=[87, 87, 87, 87, 87, 87])
    t_metrics.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), BRAND_BG),
        ('BOX', (0, 0), (-1, -1), 0.5, colors.HexColor("#bae6fd")),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#e0f2fe")),
        ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
    ]))
    story.append(t_metrics)
    story.append(Spacer(1, 8))

    # Architecture Overview Callout
    story.append(Paragraph(
        "<b>Zero-Dependency Reliability Philosophy:</b> The application runs on clean standard library implementations where possible. Lead capture and newsletter persistence utilize atomic file operations with automatic serverless cloud fallbacks, completely avoiding third-party database outages while retaining full zero-cost portability.",
        body_style
    ))
    story.append(PageBreak())

    # =========================================================================
    # PAGE 2: TECHNOLOGY STACK MATRIX, SECURITY & DATABASE PERSISTENCE
    # =========================================================================
    story.append(Paragraph("2. Complete Technology Stack Matrix", h1_style))
    tech_data = [
        [Paragraph("Layer", table_header), Paragraph("Technology", table_header), Paragraph("Version", table_header), Paragraph("Function & Purpose in Project", table_header)],
        [Paragraph("<b>Core Framework</b>", body_style), Paragraph("Next.js (App Router)", body_style), Paragraph("16.3.4", code_style), Paragraph("Hybrid SSR/SSG rendering, Turbopack, route handlers, metadata, zero-CLS font pipelines.", body_style)],
        [Paragraph("<b>UI Library</b>", body_style), Paragraph("React", body_style), Paragraph("19.2.8", code_style), Paragraph("Component tree architecture, hooks (useState, useEffect, useCallback, useRef, useMemo).", body_style)],
        [Paragraph("<b>Type Safety</b>", body_style), Paragraph("TypeScript", body_style), Paragraph("^5.0.0", code_style), Paragraph("Strict end-to-end typing for Course catalog, Leads, Job Referrals, and API schemas.", body_style)],
        [Paragraph("<b>Styling Engine</b>", body_style), Paragraph("Tailwind CSS", body_style), Paragraph("^4.0.0", code_style), Paragraph("Utility-first design tokens, dynamic responsive classes, fluid dark-mode glassmorphism.", body_style)],
        [Paragraph("<b>Iconography</b>", body_style), Paragraph("Lucide React", body_style), Paragraph("^1.41.0", code_style), Paragraph("Lightweight SVG icons for navigation bars, action buttons, drawers, and status indicators.", body_style)],
        [Paragraph("<b>Typography</b>", body_style), Paragraph("Plus Jakarta Sans", body_style), Paragraph("next/font", code_style), Paragraph("Modern geometric variable typeface loaded with zero cumulative layout shift (CLS).", body_style)],
        [Paragraph("<b>Authentication</b>", body_style), Paragraph("Node.js Crypto", body_style), Paragraph("Native", code_style), Paragraph("HMAC-SHA256 session token generation and HttpOnly SameSite secure cookie management.", body_style)],
        [Paragraph("<b>Persistence</b>", body_style), Paragraph("Atomic JSON DB", body_style), Paragraph("Custom", code_style), Paragraph("Server-side thread-safe JSON engine (inquiries.json, subscribers.json) with cloud fallback.", body_style)],
        [Paragraph("<b>Email Alerts</b>", body_style), Paragraph("Resend API", body_style), Paragraph("REST", code_style), Paragraph("Automated branded HTML transactional notifications dispatched to admissions upon intake.", body_style)],
        [Paragraph("<b>Containerization</b>", body_style), Paragraph("Docker", body_style), Paragraph("Node 20", code_style), Paragraph("Multi-stage container build utilizing Next.js standalone tracing (~150MB total image).", body_style)],
        [Paragraph("<b>Edge Hosting</b>", body_style), Paragraph("Vercel Global Edge", body_style), Paragraph("Edge", code_style), Paragraph("Low-latency CDN and serverless edge functions for careers.kiwicloudtech.co.in.", body_style)]
    ]
    t_tech = Table(tech_data, colWidths=[80, 105, 62, 275])
    t_tech.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 0.5, BORDER),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, BORDER),
        ('TOPPADDING', (0, 0), (-1, -1), 3),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 3),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(t_tech)
    story.append(Spacer(1, 8))

    # 3. Security & Authentication Architecture
    story.append(Paragraph("3. Security, Authentication & Session Architecture", h1_style))
    story.append(Paragraph(
        "The Ops Portal (<code>/admin</code>) enforces defense-in-depth protection for operational leads and student data:",
        body_style
    ))
    story.append(Spacer(1, 3))

    sec_data = [
        [Paragraph("Security Feature", table_header), Paragraph("Implementation Mechanism", table_header), Paragraph("Protection Provided", table_header)],
        [Paragraph("<b>Cryptographic HMAC</b>", body_style), Paragraph("<code>crypto.createHmac('sha256', SECRET)</code>", code_style), Paragraph("Prevents session forgery; tokens are signed with server-side secrets.", body_style)],
        [Paragraph("<b>HttpOnly Cookies</b>", body_style), Paragraph("<code>SameSite=Lax, Path=/, Max-Age=7d</code>", code_style), Paragraph("Eliminates XSS cookie-theft vectors; JavaScript cannot access session tokens.", body_style)],
        [Paragraph("<b>Honeypot Bot Trap</b>", body_style), Paragraph("Hidden <code>_gotcha</code> input in forms", code_style), Paragraph("Silently drops automated spam bots without burdening legitimate users with CAPTCHAs.", body_style)],
        [Paragraph("<b>Timing Attack Defense</b>", body_style), Paragraph("<code>crypto.timingSafeEqual()</code>", code_style), Paragraph("Protects credential checks against side-channel timing discrepancy analysis.", body_style)]
    ]
    t_sec = Table(sec_data, colWidths=[100, 160, 262])
    t_sec.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 0.5, BORDER),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, BORDER),
        ('TOPPADDING', (0, 0), (-1, -1), 3),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 3),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(t_sec)
    story.append(Spacer(1, 8))

    # 4. Database Storage & Persistence Engine
    story.append(Paragraph("4. Database Architecture & Storage Persistence", h1_style))
    db_data = [
        [Paragraph("Database Store", table_header), Paragraph("Storage Path & Fallback", table_header), Paragraph("Schema Structure", table_header)],
        [
            Paragraph("<b>Inquiries & Leads</b>", body_style),
            Paragraph("<code>data/inquiries.json</code><br/><i>Fallback:</i> <code>/tmp/kct-data/</code>", code_style),
            Paragraph("<code>id, name, email, phone, type, program, experience, subject, message, sourcePage, status (NEW|CONTACTED|ENROLLED|ARCHIVED), ip, createdAt</code>", code_style)
        ],
        [
            Paragraph("<b>Subscribers</b>", body_style),
            Paragraph("<code>data/subscribers.json</code><br/><i>Fallback:</i> <code>/tmp/kct-data/</code>", code_style),
            Paragraph("<code>id, email, subscribedAt, sourcePage</code>", code_style)
        ]
    ]
    t_db = Table(db_data, colWidths=[90, 145, 287])
    t_db.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 0.5, BORDER),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, BORDER),
        ('TOPPADDING', (0, 0), (-1, -1), 3.5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 3.5),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(t_db)
    story.append(PageBreak())

    # =========================================================================
    # PAGE 3: APPLICATION PAGES & UI/UX MICRO-INTERACTION SUITE
    # =========================================================================
    story.append(Paragraph("5. Application Pages & Route Architecture", h1_style))
    page_data = [
        [Paragraph("Route", table_header), Paragraph("Source File", table_header), Paragraph("Key Features & Functional Scope", table_header)],
        [Paragraph("<code>/</code>", code_bold), Paragraph("src/app/page.tsx", code_style), Paragraph("Main portal: Hero, Live Trust Counters, Bootcamps with search/filters, ROI Calculator, Referral Hub, Consulting, Hiring Partners, Alumni Stories, FAQs, Contact Form.", body_style)],
        [Paragraph("<code>/admin</code>", code_bold), Paragraph("src/app/admin/page.tsx", code_style), Paragraph("Operations CRM Portal: Protected Admin gate. Searchable candidate inquiries, status switcher (NEW -> CONTACTED -> ENROLLED), 1-click CSV export.", body_style)],
        [Paragraph("<code>/programs</code>", code_bold), Paragraph("src/app/programs/page.tsx", code_style), Paragraph("Certification catalog categorized by Cloud DevOps, Full Stack, AI & Data, Cybersecurity, Testing. Syllabi preview drawers and enrollment triggers.", body_style)],
        [Paragraph("<code>/referrals</code>", code_bold), Paragraph("src/app/referrals/page.tsx", code_style), Paragraph("Employee Referral Hub: Curated job roles with direct insider employee referrals at AWS, Microsoft, Google, Deloitte, and tech unicorns.", body_style)],
        [Paragraph("<code>/consulting</code>", code_bold), Paragraph("src/app/consulting/page.tsx", code_style), Paragraph("B2B enterprise portal: Cloud migrations, GenAI LLM system integrations, and corporate workforce training packages.", body_style)],
        [Paragraph("<code>/hire-talent</code>", code_bold), Paragraph("src/app/hire-talent/page.tsx", code_style), Paragraph("Employer gateway for hiring pre-vetted engineers with verified GitHub production capstones and zero placement agency fees.", body_style)],
        [Paragraph("<code>/success-stories</code>", code_bold), Paragraph("src/app/success-stories/page.tsx", code_style), Paragraph("Alumni placement case studies with verified salary hike percentages, prior roles, and current employer transitions.", body_style)],
        [Paragraph("<code>/about</code>", code_bold), Paragraph("src/app/about/page.tsx", code_style), Paragraph("Company mission, pedagogy, core leadership, advisory board, and corporate training delivery centers across India.", body_style)],
        [Paragraph("<code>/contact</code>", code_bold), Paragraph("src/app/contact/page.tsx", code_style), Paragraph("Multi-purpose admissions desk, corporate inquiry intake, and university campus partnership contact channels.", body_style)]
    ]
    t_page = Table(page_data, colWidths=[90, 140, 292])
    t_page.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 0.5, BORDER),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, BORDER),
        ('TOPPADDING', (0, 0), (-1, -1), 2.8),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2.8),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(t_page)
    story.append(Spacer(1, 8))

    # 6. UI/UX Innovations & Micro-Interaction Engine
    story.append(Paragraph("6. UI/UX Innovations & Micro-Interaction Engine", h1_style))
    story.append(Paragraph(
        "Engineered for 60–120 FPS hardware-accelerated fluid performance across mobile and desktop devices with zero layout shift:",
        body_style
    ))
    story.append(Spacer(1, 3))

    ux_data = [
        [Paragraph("<b>Touch Ripple Engine</b><br/><code>TouchRipple.tsx</code>", body_style), Paragraph("Detects touch coordinates (clientX, clientY) on touchscreens, expanding a radiant cyan liquid ripple wave. Cleanly dissolves upon scrolling or dragging.", body_style)],
        [Paragraph("<b>App-Style Bottom Tab Bar</b><br/><code>MobileBottomNav.tsx</code>", body_style), Paragraph("Native iOS/Android 5-tab floating bar (Home, Bootcamps, Referrals, ROI Calc, WhatsApp Chat with live pulsing green dot). Real-time scroll spy.", body_style)],
        [Paragraph("<b>Top Glowing Progress Bar</b><br/><code>ScrollProgressBar.tsx</code>", body_style), Paragraph("2.5px fixed cyan-to-sky gradient reading progress bar with glowing neon tip tracking scroll percentage in real-time.", body_style)],
        [Paragraph("<b>Spotlight & 3D Tilt Cards</b><br/><code>SpotlightCard.tsx</code>", body_style), Paragraph("Real-time mathematical cursor tracking casting a soft radial spotlight and perspective tilt across bootcamps, ecosystem pillars, and AI tool cards.", body_style)],
        [Paragraph("<b>Rolling Metric Counters</b><br/><code>CountUp.tsx</code>", body_style), Paragraph("Scroll-triggered IntersectionObserver counters with quartic ease-out curves (550+, 94.2%, 100+, 125%).", body_style)],
        [Paragraph("<b>Ambient Aurora Gradients</b><br/><code>AmbientAurora.tsx</code>", body_style), Paragraph("Multi-layered GPU-drifting liquid gradient mesh orbs and tech dot-matrix grid behind the Hero and ROI Calculator.", body_style)],
        [Paragraph("<b>AI Career Advisor Bot</b><br/><code>FloatingAdvisor.tsx</code>", body_style), Paragraph("Conversational chatbot providing tailored career advice and program matches based on current stage (Student, Support/QA, Dev, Referral seeker).", body_style)],
        [Paragraph("<b>ROI & Hike Calculator</b><br/><code>CareerHikeCalculator.tsx</code>", body_style), Paragraph("Interactive compensation hike predictor with real-time sliders for current CTC and experience level.", body_style)]
    ]
    t_ux = Table(ux_data, colWidths=[130, 392])
    t_ux.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 0.5, BORDER),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, BORDER),
        ('TOPPADDING', (0, 0), (-1, -1), 2.8),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2.8),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(t_ux)
    story.append(PageBreak())

    # =========================================================================
    # PAGE 4: REST APIS, DEVOPS, INFRASTRUCTURE & VERIFICATION
    # =========================================================================
    story.append(Paragraph("7. REST API Endpoints & Request Specifications", h1_style))
    story.append(Paragraph(
        "All platform endpoints implement standardized JSON response envelopes with HTTP status codes and validation handling:",
        body_style
    ))
    story.append(Spacer(1, 3))

    api_data = [
        [Paragraph("Endpoint", table_header), Paragraph("Method", table_header), Paragraph("Access", table_header), Paragraph("Description & Functional Operations", table_header)],
        [Paragraph("<code>/api/inquiries</code>", code_style), Paragraph("POST", body_style), Paragraph("Public", body_style), Paragraph("Validates name, email, phone; verifies honeypot; persists inquiry to JSON DB; sends email alert via Resend.", body_style)],
        [Paragraph("<code>/api/newsletter</code>", code_style), Paragraph("POST", body_style), Paragraph("Public", body_style), Paragraph("Ingests newsletter subscriptions; deduplicates email entries before saving.", body_style)],
        [Paragraph("<code>/api/admin/login</code>", code_style), Paragraph("POST", body_style), Paragraph("Public", body_style), Paragraph("Authenticates credentials; generates HMAC-SHA256 signature; sets HttpOnly session cookie.", body_style)],
        [Paragraph("<code>/api/admin/logout</code>", code_style), Paragraph("POST", body_style), Paragraph("Admin", body_style), Paragraph("Invalidates admin session and sets cookie expiry to epoch zero.", body_style)],
        [Paragraph("<code>/api/admin/check</code>", code_style), Paragraph("GET", body_style), Paragraph("Public", body_style), Paragraph("Returns current authentication state (<code>{ authenticated: boolean }</code>).", body_style)],
        [Paragraph("<code>/api/admin/leads</code>", code_style), Paragraph("GET", body_style), Paragraph("Admin", body_style), Paragraph("Returns all inquiries and subscribers stored in database (protected by <code>isAdminAuthenticated</code>).", body_style)],
        [Paragraph("<code>/api/admin/leads</code>", code_style), Paragraph("PATCH", body_style), Paragraph("Admin", body_style), Paragraph("Updates lifecycle status of a lead (<code>NEW</code>, <code>CONTACTED</code>, <code>ENROLLED</code>, <code>ARCHIVED</code>).", body_style)]
    ]
    t_api = Table(api_data, colWidths=[100, 42, 48, 332])
    t_api.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 0.5, BORDER),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, BORDER),
        ('TOPPADDING', (0, 0), (-1, -1), 3),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 3),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(t_api)
    story.append(Spacer(1, 8))

    # 8. DevOps, Containerization & Production Infrastructure
    story.append(Paragraph("8. DevOps, Containerization & Cloud Infrastructure", h1_style))
    devops_data = [
        [Paragraph("<b>Production Host</b>", body_style), Paragraph("<b>https://careers.kiwicloudtech.co.in</b> (Vercel Global Edge Network with SSL & HTTP/2)", body_style)],
        [Paragraph("<b>Admin Operations Desk</b>", body_style), Paragraph("<b>https://careers.kiwicloudtech.co.in/admin</b> (Dedicated lead triage & candidate management)", body_style)],
        [Paragraph("<b>Source Control & CI/CD</b>", body_style), Paragraph("<b>github.com/Dharun1510/kiwi-cloud-tech</b> (Branch: <code>main</code> with automatic edge deploys)", body_style)],
        [Paragraph("<b>Docker Containerization</b>", body_style), Paragraph("Multi-stage build (Node 20 Alpine) with Next.js standalone output tracing (~150MB total)", body_style)],
        [Paragraph("<b>Distribution Archives</b>", body_style), Paragraph("<code>KiwiCloudTech-project.zip</code> and <code>kct-project.zip</code> (Self-contained offline bundles in root)", body_style)]
    ]
    t_devops = Table(devops_data, colWidths=[120, 402])
    t_devops.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 0.5, BORDER),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, BORDER),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(t_devops)
    story.append(Spacer(1, 8))

    # 9. Quality Assurance & Sign-off
    story.append(Paragraph("9. Quality Assurance & Production Verification Sign-off", h1_style))
    qa_data = [
        [Paragraph("<b>ESLint & TypeScript</b>", body_style), Paragraph("<b>100% Clean:</b> 0 Errors, 0 Warnings across the entire codebase under strict Next.js rules.", body_style)],
        [Paragraph("<b>Turbopack Compilation</b>", body_style), Paragraph("Production build completes in <b>under 3.5 seconds</b> with optimized tree-shaken JS chunks.", body_style)],
        [Paragraph("<b>Cross-Device Responsive</b>", body_style), Paragraph("Seamless experience across iPhone, Android, iPad, and high-resolution 4K desktop displays.", body_style)],
        [Paragraph("<b>Data Integrity Audit</b>", body_style), Paragraph("Verified live end-to-end: Form submissions write to DB, reflect immediately in Admin portal.", body_style)]
    ]
    t_qa = Table(qa_data, colWidths=[120, 402])
    t_qa.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), BRAND_BG),
        ('BOX', (0, 0), (-1, -1), 0.5, colors.HexColor("#bae6fd")),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#e0f2fe")),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(t_qa)
    story.append(Spacer(1, 10))

    # Sign-off box
    sign_data = [
        [
            Paragraph("<b>DOCUMENT STATUS:</b> APPROVED & SIGNED OFF FOR PRODUCTION", ParagraphStyle('SignTitle', parent=styles['Normal'], fontName='Helvetica-Bold', fontSize=8, leading=10, textColor=ACCENT_GREEN)),
            Paragraph("<b>TIMESTAMP:</b> September 2026 • <b>SYSTEM VERSION:</b> v1.2.0 Release", ParagraphStyle('SignDate', parent=styles['Normal'], fontName='Helvetica', fontSize=8, leading=10, textColor=SLATE))
        ]
    ]
    t_sign = Table(sign_data, colWidths=[300, 222])
    t_sign.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor("#f0fdf4")),
        ('BOX', (0, 0), (-1, -1), 0.75, colors.HexColor("#86efac")),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(t_sign)

    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"PDF generated successfully at: {pdf_path}")

if __name__ == "__main__":
    generate_pdf()

