import { TranscriptSegment } from '../types';

export const TRANSCRIPT_DATA: TranscriptSegment[] = [
  {
    slideId: 1,
    title: {
      en: 'Slide 1: The Hidden Network Behind Modern Software',
      fa: 'اسلاید ۱: شبکه پنهان در پسِ نرم‌افزارهای مدرن',
    },
    durationMin: 2,
    opening: {
      en: 'Welcome everyone. Today we examine a landmark 2025 Journal of Management Information Systems study by Eunae Yoo, Christopher Craighead, and Sagar Samtani. Modern software is rarely written from scratch—nearly 80% of modern source code comes from imported open-source dependencies. Because each dependency imports its own dependencies, every software package sits atop a deep, evolving complex network. When even one obscure package three tiers down contains a flaw, that vulnerability propagates upward—just as a single web framework dependency enabled the 2017 Equifax breach exposing 143 million people.',
      fa: 'سلام و خوش آمدید. امروز مقاله مهم سال ۲۰۲۵ نشریه JMIS نوشته یو، کریگ‌هد و سمتانی را از زاویه شبکه‌های پیچیده بررسی می‌کنیم. در مهندسی نرم‌افزار مدرن تقریباً ۸۰ درصد کدها از طریق بسته‌های وابسته آماده وارد می‌شوند. از آنجا که هر وابستگی خود به بسته‌های دیگر متکی است، هر نرم‌افزار بر فراز یک شبکه پیچیده و پویا قرار می‌گیرد. اگر تنها یک کتابخانه کوچک در لایه سوم دچار آسیب‌پذیری شود، این ریسک به کل زنجیره سرایت می‌کند؛ دقیقاً همان‌گونه که در نفوذ سال ۲۰۱۷ شرکت Equifax اطلاعات ۱۴۳ میلیون نفر افشا شد.',
    },
    demoCue: {
      en: 'Click on a Tier-3 node (e.g., "crypto-util" or "parse-core") in the interactive supply graph on the right. Let the red propagation pulse travel up the directed edges to the focal application so students immediately see transitive risk propagation.',
      fa: 'روی یکی از گره‌های لایه سوم (مانند crypto-util یا parse-core) در گراف تعاملی سمت چپ/راست کلیک کنید تا موج قرمزرنگ سرایت آسیب‌پذیری در امتداد یال‌های جهت‌دار به بسته اصلی برسد و دانشجویان مفهوم ریسک تراگذری را به چشم ببینند.',
    },
    coreTalkingPoints: {
      en: [
        '60% of open-source software and 81% of commercial software contain at least one known vulnerable dependency.',
        'Software supply chain attacks via vulnerable dependencies surged by 650% between 2020 and 2021, affecting 21% of firms.',
        'Core research question: How does the topology of a package’s dependency network—specifically complexity and tight coupling—shape its vulnerability risk?',
      ],
      fa: [
        '۶۰ درصد نرم‌افزارهای متن‌باز و ۸۱ درصد نرم‌افزارهای تجاری حداقل یک وابستگی آسیب‌پذیر شناخته‌شده دارند.',
        'حملات زنجیره تأمین نرم‌افزار از طریق وابستگی‌های آسیب‌پذیر بین سال‌های ۲۰۲۰ تا ۲۰۲۱ رشد ۶۵۰ درصدی داشته و ۲۱ درصد شرکت‌ها را درگیر کرده است.',
        'پرسش کلیدی پژوهش: توپولوژی شبکه وابستگی—به‌ویژه پیچیدگی و پیوند نزدیک—چگونه احتمال و شدت آسیب‌پذیری یک بسته را تعیین می‌کند؟',
      ],
    },
    transition: {
      en: 'To move beyond counting packages and truly explain why certain network shapes fail, the authors draw on a classic systems-theory framework: Normal Accident Theory.',
      fa: 'برای فراتر رفتن از شمارش ساده بسته‌ها و تبیین چرایی شکست برخی ساختارهای شبکه‌ای، نویسندگان به یک چارچوب کلاسیک در نظریه سیستم‌ها یعنی «نظریه حوادث عادی» تکیه می‌کنند.',
    },
  },
  {
    slideId: 2,
    title: {
      en: 'Slide 2: Complex-Networks Lens & Normal Accident Theory',
      fa: 'اسلاید ۲: نگاه شبکه‌های پیچیده و نظریه حوادث عادی (NAT)',
    },
    durationMin: 2,
    opening: {
      en: 'Charles Perrow’s Normal Accident Theory argues that failures are structurally embedded in systems that are both complex and tightly coupled. Yoo and colleagues bridge this physical supply-chain lens to digital software supply chains. In a software dependency graph, complexity reflects the sheer number of distinct components requiring monitoring, while tight coupling captures interdependence—how easily a change or patch to one package ripples across others. Crucially, the authors highlight a behavioral tension: do structural hazards overwhelm developer attention as NAT predicts, or do they heighten perceived stakes and trigger proactive vigilance?',
      fa: 'نظریه حوادث عادی چارلز پرو استدلال می‌کند که شکست‌ها ریشه در ساختار سیستم‌هایی دارند که همزمان پیچیده و دارای پیوند نزدیک هستند. نویسندگان این مقاله، ادبیات شبکه‌های تأمین فیزیکی را به زنجیره تأمین دیجیتال پیوند می‌دهند. در گراف وابستگی نرم‌افزار، پیچیدگی بیانگر تعداد اجزای مستقلی است که باید پایش شوند، و پیوند نزدیک نشان‌دهنده شدت درهم‌تنیدگی و اثر موجی تغییرات است. نکته ظریف اینجاست: آیا این دو ویژگی ظرفیت شناختی توسعه‌دهندگان را فرسوده می‌کنند (پیش‌بینی NAT)، یا با آشکارتر کردن پیامدهای شکست، هوشیاری و نظارت امنیتی را افزایش می‌دهند؟',
    },
    demoCue: {
      en: 'Toggle the 2×2 interactive Topology Sandbox switches (Complexity: Low → High, Tight Coupling: Loose → Tight). Pause on the High-Complexity + Tight-Coupling quadrant to illustrate the two hypotheses (H1+ and H2+) before revealing that empirical reality will surprise us.',
      fa: 'کلیدهای شبیه‌ساز توپولوژی ۲×۲ را تغییر دهید (پیچیدگی از کم به زیاد و پیوند از سست به نزدیک). روی حالت پیچیدگی بالا + پیوند نزدیک مکث کنید تا هر دو فرضیه (H1+ و H2+) را توضیح دهید و کنجکاوی کلاس را برای نتیجه غیرمنتظره تجربی برانگیزید.',
    },
    coreTalkingPoints: {
      en: [
        'H1 (+): Higher dependency network complexity increases vulnerability probability via more injection points (Σ p_d) and higher monitoring workload.',
        'H2 (+): Higher tight coupling is hypothesized to increase vulnerability probability due to ripple-effect mapping costs and cognitive load.',
        'Theoretical contribution: Prior research studied physical supply chains only up to tiers 1–2; software graphs let us observe the complete multi-tier topology.',
      ],
      fa: [
        'فرضیه ۱ (+): پیچیدگی بالاتر شبکه به دلیل افزایش نقاط تزریق آسیب‌پذیری و هزینه بالای پایش کد، احتمال وجود وابستگی آسیب‌پذیر را افزایش می‌دهد.',
        'فرضیه ۲ (+): پیوند نزدیک‌تر به دلیل دشواری پیش‌بینی اثر موجی تغییرات و بار شناختی بیشتر، طبق نظریه باید احتمال آسیب‌پذیری را بالا ببرد.',
        'نوآوری نظری: مطالعات پیشین زنجیره تأمین فیزیکی تنها تا لایه اول یا دوم را می‌دیدند، اما گراف نرم‌افزار امکان رصد کامل تمام لایه‌ها را فراهم می‌کند.',
      ],
    },
    transition: {
      en: 'Let us formalize these two structural concepts mathematically on a real directed dependency graph.',
      fa: 'حالا بیایید این دو مفهوم ساختاری را به‌صورت دقیق و ریاضی روی یک گراف وابستگی جهت‌دار صورت‌بندی کنیم.',
    },
  },
  {
    slideId: 3,
    title: {
      en: 'Slide 3: Graph Formalization — Measuring Complexity & Tight Coupling',
      fa: 'اسلاید ۳: صورت‌بندی گرافی — اندازه‌گیری پیچیدگی و پیوند نزدیک',
    },
    durationMin: 2.5,
    opening: {
      en: 'Here we reconstruct Figure 1 from the paper. Every software package sits in a directed graph G = (V, E), where a directed edge from B to A means A depends on B. Path length defines the supply-chain tier: direct dependencies sit at tier 1, while indirect transitive dependencies sit at tiers 2, 3, and beyond. Complexity is simply the count of unique direct and indirect dependencies—averaging 278.3 per package and reaching 1,801 in the dataset. Tight coupling is operationalized via the all-paths dependency reachability matrix M: the sum of matrix entries divided by N squared, times 100. It answers a concrete question: if one dependency changes, what percentage of the network is affected?',
      fa: 'در اینجا شکل ۱ مقاله را بازسازی کرده‌ایم. هر بسته نرم‌افزاری در یک گراف جهت‌دار G = (V, E) قرار دارد که در آن یال از B به A یعنی A به B وابسته است. طول مسیر، لایه یا Tier وابستگی را مشخص می‌کند: وابستگی‌های مستقیم در لایه ۱ و وابستگی‌های غیرمستقیم در لایه‌های ۲، ۳ و عمیق‌تر هستند. «پیچیدگی» برابر تعداد کل وابستگی‌های یکتا (به‌طور میانگین ۲۷۸٫۳ و حداکثر ۱۸۰۱ بسته) است. «پیوند نزدیک» از طریق ماتریس دسترس‌پذیری تمام مسیرها M تعریف می‌شود: مجموع درایه‌های ۱ تقسیم بر مجذور تعداد گره‌ها ضربدر ۱۰۰؛ که نشان می‌دهد تغییر در یک وابستگی به‌طور میانگین چند درصد شبکه را متأثر می‌کند.',
    },
    demoCue: {
      en: 'Click the preset buttons ("Add Cross-Link B ← D" and "Add Shared Core B ← E") or click individual cells in the interactive Reachability Matrix. Ask students to watch Complexity stay constant (4 dependencies) while Tight Coupling jumps dramatically as interdependence rises!',
      fa: 'روی دکمه‌های افزودن یال میان‌لایه‌ای (مثلاً اتصال B به D یا B به E) کلیک کنید یا مستقیماً روی درایه‌های ماتریس کلیک کنید. از دانشجویان بخواهید توجه کنند که بدون تغییر تعداد گره‌ها (پیچیدگی ثابت)، درصد پیوند نزدیک چگونه به‌شدت جهش می‌کند.',
    },
    coreTalkingPoints: {
      en: [
        'Mean Complexity = 278.26 unique dependencies (SD = 244.44, Max = 1,801); mean Horizontal width = 11.91; mean Vertical depth = 10.95 tiers (Max = 37).',
        'Mean Tight Coupling = 5.59% (SD = 6.83%, Range: 0.60% to 88.89%).',
        'Crucial topological insight: Two networks with identical node counts can have vastly different coupling densities depending on cross-tier edge sharing.',
      ],
      fa: [
        'میانگین پیچیدگی ۲۷۸٫۲۶ وابستگی یکتا (حداکثر ۱۸۰۱)، میانگین عرض افقی ۱۱٫۹۱ و میانگین عمق عمودی ۱۰٫۹۵ لایه (حداکثر ۳۷ لایه) است.',
        'میانگین پیوند نزدیک ۵٫۵۹ درصد (در بازه ۰٫۶۰ تا ۸۸٫۸۹ درصد) گزارش شده است.',
        'نکته کلیدی توپولوژیک: دو شبکه با تعداد گره کاملاً یکسان می‌توانند بسته به میزان اشتراک یال‌ها، پیوند نزدیک کاملاً متفاوتی داشته باشند.',
      ],
    },
    transition: {
      en: 'Of course, observing correlations in a network graph is not enough for causal inference—developers choose dependencies strategically. Next, let us see how the authors tackle scale and endogeneity.',
      fa: 'البته مشاهده همبستگی ساده در گراف برای استنتاج علّی کافی نیست، زیرا توسعه‌دهندگان وابستگی‌ها را تصادفی انتخاب نمی‌کنند. در اسلاید بعد می‌بینیم نویسندگان چگونه چالش مقیاس و درون‌زایی را حل کرده‌اند.',
    },
  },
  {
    slideId: 4,
    title: {
      en: 'Slide 4: Empirical Dataset & Causal Identification Strategy',
      fa: 'اسلاید ۴: مجموعه داده تجربی و راهبرد شناسایی علّی',
    },
    durationMin: 2,
    opening: {
      en: 'The empirical foundation is massive. Starting from all 510,185 JavaScript packages across GitHub, GH Archive, and NPM between October 2015 and January 2019, the authors filtered to packages with at least one dependency and took a 10% random sample—yielding 40,049 packages and over one million package-month network snapshots matched against 659 GitHub Security Advisories. On average, 18.3% of package-months contain a vulnerable dependency. To counter reverse causality and endogenous dependency selection, they combine one-month lagged predictors, two-way package and month fixed effects, and a two-stage control function using peer-package instrumental variables.',
      fa: 'بنیان تجربی این مطالعه بسیار گسترده است. از میان ۵۱۰٬۱۸۵ بسته جاوااسکریپت روی GitHub و NPM در بازه اکتبر ۲۰۱۵ تا ژانویه ۲۰۱۹، یک نمونه تصادفی ۱۰ درصدی شامل ۴۰٬۰۴۹ بسته و بیش از ۱٬۰۱۰٬۰۰۰ مشاهده بسته-ماه ساخته شد و با ۶۵۹ گزارش آسیب‌پذیری GitHub Advisory تطبیق داده شد. به‌طور میانگین در ۱۸٫۳ درصد مشاهدات، حداقل یک وابستگی آسیب‌پذیر وجود دارد. برای مقابله با علیت معکوس و درون‌زایی انتخاب وابستگی‌ها، نویسندگان از متغیرهای با وقفه یک‌ماهه، اثرات ثابت دوطرفه (بسته و ماه) و روش تابع کنترل دومرحله‌ای با متغیرهای ابزاری همتا استفاده کرده‌اند.',
    },
    demoCue: {
      en: 'Click sequentially through Steps 1 to 4 of the interactive Causal Pipeline diagram to inspect the peer-package ±20% matching rule for the instrumental variables and the five robustness checks, including cross-language validation on Rust.',
      fa: 'به‌ترتیب روی گام‌های ۱ تا ۴ در نمودار خط‌لوله علّی کلیک کنید تا معیار ±۲۰ درصد انتخاب بسته‌های همتا برای متغیرهای ابزاری و ۵ آزمون استحکام (از جمله تکرار نتایج در زبان Rust) نمایش داده شود.',
    },
    coreTalkingPoints: {
      en: [
        'Panel dataset: 1,010,173 total package-month snapshots; 539,478 observations across 24,654 packages in the conditional FE logit estimation.',
        'Control Function IVs: Mean Complexity and Tight Coupling of peer packages within ±20% of dependents, developers, stars, size, and age.',
        '5 Robustness Checks: Alternate 10% JS sample, Rust ecosystem sample, FE linear probability model, random effects logit, and vulnerability count DV.',
      ],
      fa: [
        'داده پانل: ۱٬۰۱۰٬۱۷۳ مشاهده بسته-ماه؛ ۵۳۹٬۴۷۸ مشاهده و ۲۴٬۶۵۴ بسته در برآورد لاجیت با اثرات ثابت.',
        'متغیرهای ابزاری تابع کنترل: میانگین پیچیدگی و پیوند نزدیک بسته‌های همتا در بازه ±۲۰ درصد از نظر تعداد وابستگان، توسعه‌دهندگان، ستاره‌ها، حجم و سن.',
        '۵ آزمون استحکام: نمونه ۱۰ درصدی جایگزین جاوااسکریپت، مجموعه داده زبان Rust، مدل احتمال خطی، اثرات تصادفی و متغیر وابسته شمارشی.',
      ],
    },
    transition: {
      en: 'With a rigorous causal specification in place, what actually happens when we estimate the model? Here comes the central surprise of the paper.',
      fa: 'حالا با این مدل علّی دقیق، وقتی رگرسیون برآورد می‌شود چه نتیجه‌ای به دست می‌آید؟ در اسلاید بعدی به شگفتی اصلی مقاله می‌رسیم.',
    },
  },
  {
    slideId: 5,
    title: {
      en: 'Slide 5: Core Empirical Surprise — Complexity Hurts, Tight Coupling Protects',
      fa: 'اسلاید ۵: شگفتی اصلی تجربی — پیچیدگی مخرب است، اما پیوند نزدیک محافظت می‌کند',
    },
    durationMin: 2.5,
    opening: {
      en: 'Look at Table 2. Consistent with Hypothesis 1, dependency network complexity significantly increases vulnerability risk: the logit coefficient is +0.0015, meaning an average jump of 23 dependencies raises the odds of relying on a vulnerable dependency by 3.5%. Now look at Hypothesis 2—the exact opposite of Normal Accident Theory’s classic prediction! Tight coupling has a highly significant negative coefficient of -0.0969. A single percentage-point increase in tight coupling reduces vulnerability odds by approximately 9%. Even more strikingly, when the authors replace binary probability with average CVSS vulnerability severity (0 to 4), both results hold in the exact same directions.',
      fa: 'به نتایج جدول ۲ نگاه کنید. مطابق فرضیه اول، پیچیدگی شبکه به‌طور معناداری ریسک آسیب‌پذیری را افزایش می‌دهد: ضریب لاجیت برابر ۰٫۰۰۱۵+ است؛ یعنی یک افزایش میانگین ۲۳ تایی در وابستگی‌ها، شانس وجود وابستگی آسیب‌پذیر را ۳٫۵ درصد بالا می‌برد. اما در فرضیه دوم با نتیجه‌ای کاملاً برخلاف پیش‌بینی کلاسیک NAT روبه‌رو می‌شویم! ضریب پیوند نزدیک برابر ۰٫۰۹۶۹- و کاملاً معنادار است؛ یعنی هر یک واحد درصد افزایش در پیوند نزدیک، شانس آسیب‌پذیری را حدود ۹ درصد کاهش می‌دهد. جالب‌تر آنکه وقتی متغیر وابسته را به «شدت آسیب‌پذیری بر اساس CVSS» (از ۰ تا ۴) تغییر می‌دهیم، دقیقاً همین دو اثر با جهت یکسان تکرار می‌شوند.',
    },
    demoCue: {
      en: 'Switch the metric tab between "Likelihood (FE Logit)" and "CVSS Severity (FE OLS)", then drag the "+Dependencies" slider up to +23 (showing +3.5% odds) and the "+Tight Coupling" slider to +1 pp (showing -9.2% odds) to dramatize the opposing structural forces.',
      fa: 'تب بین «احتمال آسیب‌پذیری (Logit)» و «شدت CVSS (OLS)» را جابه‌جا کنید و اسلایدر افزایش وابستگی را روی ۲۳+ (نمایش ۳٫۵٪+) و اسلایدر پیوند نزدیک را روی ۱+ درصد (نمایش ۹٫۲٪-) ببرید تا تقابل این دو نیروی ساختاری ملموس شود.',
    },
    coreTalkingPoints: {
      en: [
        'H1 Supported: Complexity β = +0.0015*** (p < 0.01) → +0.2% odds per dependency, +3.5% for an average +23-dependency expansion.',
        'H2 Reversed: Tight Coupling β = -0.0969*** (p < 0.01) → -9.2% (~9%) odds per +1 percentage-point increase in coupling.',
        'Severity Confirmation (CVSS 0–4): Complexity β = +0.0004*** (higher severity); Tight Coupling β = -0.0098*** (lower severity).',
      ],
      fa: [
        'تأیید H1: ضریب پیچیدگی ۰٫۰۰۱۵+ (p < 0.01) ← افزایش ۰٫۲ درصدی شانس به ازای هر وابستگی و ۳٫۵ درصدی به ازای رشد میانگین ۲۳ وابستگی.',
        'رد و وارونگی H2: ضریب پیوند نزدیک ۰٫۰۹۶۹- (p < 0.01) ← کاهش حدود ۹ درصدی شانس به ازای هر یک واحد درصد افزایش پیوند نزدیک.',
        'تأیید در شدت CVSS: پیچیدگی شدت را بالا می‌برد (۰٫۰۰۰۴+) و پیوند نزدیک میانگین شدت آسیب‌پذیری را کاهش می‌دهد (۰٫۰۰۹۸-).',
      ],
    },
    transition: {
      en: 'Wait—does this mean tight coupling is always good for software security? Not so fast. The authors run three heterogeneity analyses that uncover a dramatic tipping point.',
      fa: 'صبر کنید—آیا این بدان معناست که پیوند نزدیک همیشه برای امنیت مفید است؟ خیر! نویسندگان با سه تحلیل ناهمگنی یک نقطه عطف شگفت‌انگیز را کشف می‌کنند.',
    },
  },
  {
    slideId: 6,
    title: {
      en: 'Slide 6: Unpacking the Paradox — The 200-Dependency Tipping Point',
      fa: 'اسلاید ۶: رمزگشایی پارادوکس — نقطه عطف ۲۰۰ وابستگی',
    },
    durationMin: 2,
    opening: {
      en: 'To reconcile their result with Normal Accident Theory, the authors interact tight coupling with complexity. Column 1 of Table 4 shows a positive, highly significant interaction term of +0.0010. Plotting the marginal effect across network size—reproducing Figure 2(a)—reveals three distinct regimes. Below 100 dependencies, tight coupling is significantly protective. Between roughly 100 and 200 dependencies, the effect crosses zero and becomes statistically insignificant. Above 200 dependencies—which is approximately the median complexity of the sample—the sign completely reverses! In large networks, tight coupling amplifies vulnerability risk just as Perrow originally warned.',
      fa: 'برای آشتی دادن این یافته با نظریه حوادث عادی، نویسندگان اثر متقابل پیوند نزدیک و پیچیدگی را وارد مدل می‌کنند. ستون ۱ جدول ۴ ضریب متقابل مثبت و معنادار ۰٫۰۰۱۰+ را نشان می‌دهد. با ترسیم نمودار اثر نهایی (بازسازی شکل ۲-الف مقاله)، سه ناحیه کاملاً متمایز پدیدار می‌شود: زیر ۱۰۰ وابستگی، پیوند نزدیک اثر محافظتی معنادار دارد؛ در حوالی ۱۰۰ تا ۲۰۰ وابستگی اثر از صفر عبور کرده و بی‌معنا می‌شود؛ و بالاتر از ۲۰۰ وابستگی—که تقریباً میانه نمونه است—علامت کاملاً معکوس می‌شود و پیوند نزدیک به یک عامل تشدیدکننده ریسک امنیتی تبدیل می‌گردد.',
    },
    demoCue: {
      en: 'Slowly scrub the Complexity slider from 20 → 100 → 200 → 600 dependencies on the interactive Figure 2(a) marginal-effects chart. Highlight the exact regime transition badge flipping from "Protective" to "Transition" to "Risk Amplifying" above 200.',
      fa: 'اسلایدر پیچیدگی را روی نمودار تعاملی شکل ۲-الف به‌آرامی از ۲۰ به ۱۰۰، ۲۰۰ و سپس ۶۰۰ وابستگی حرکت دهید تا تغییر وضعیت از «ناحیه محافظتی» به «ناحیه گذار» و سپس «تشدید ریسک بالای ۲۰۰ وابستگی» برای کلاس آشکار شود.',
    },
    coreTalkingPoints: {
      en: [
        'Interaction TightCoupling × Complexity = +0.0010*** (SE = 0.00005, p < 0.01); baseline TightCoupling = -0.0934***.',
        'Three regimes: < 100 deps (statistically negative/protective), ~100–200 deps (null/transition), > 200 deps (positive/harmful).',
        'Practical takeaway: Tight coupling is only beneficial while network size remains cognitively manageable; past ~200 nodes, coordination collapse takes over.',
      ],
      fa: [
        'ضریب اثر متقابل پیوند نزدیک × پیچیدگی برابر ۰٫۰۰۱۰+ (p < 0.01) در کنار اثر پایه ۰٫۰۹۳۴- است.',
        'سه رژیم رفتاری: کمتر از ۱۰۰ وابستگی (محافظتی)، حوالی ۱۰۰ تا ۲۰۰ (بی‌معنا/گذار)، و بیش از ۲۰۰ وابستگی (مخرب و افزاینده ریسک).',
        'درس کلیدی: پیوند نزدیک تنها تا زمانی که ابعاد شبکه در توان شناختی تیم باشد مفید است؛ پس از ۲۰۰ گره، هزینه هماهنگی غلبه می‌کند.',
      ],
    },
    transition: {
      en: 'So when networks are manageable, why exactly does tight coupling protect them? The authors uncover two complementary human-network mechanisms.',
      fa: 'پس در شبکه‌هایی که هنوز قابل مدیریت هستند، دقیقاً چه سازوکاری باعث می‌شود پیوند نزدیک امنیت را بهتر کند؟ نویسندگان دو سازوکار انسانی-شبکه‌ای مکمل را کشف می‌کنند.',
    },
  },
  {
    slideId: 7,
    title: {
      en: 'Slide 7: Two Mechanisms Behind Tight Coupling’s Protective Effect',
      fa: 'اسلاید ۷: دو سازوکار پشت اثر محافظتی پیوند نزدیک',
    },
    durationMin: 2,
    opening: {
      en: 'Figures 2(b) and 2(c) reveal that software dependency graphs are socio-technical networks—topology interacts with human maintenance capacity at two levels. First, Internal Capacity: interacting Tight Coupling with the focal package’s own active developer count yields -0.0041. Tight coupling raises the perceived cost of inaction, motivating proactive security vigilance, but only larger teams have the bandwidth to act on that awareness. Second, Inherited Ecosystem Oversight: interacting Tight Coupling with the average number of active developers per dependency yields -0.0094. Highly interconnected dependencies tend to be central, widely shared building blocks that attract large upstream maintainer communities—effectively granting the focal package inherited security scrutiny.',
      fa: 'شکل‌های ۲-ب و ۲-پ نشان می‌دهند که گراف‌های وابستگی نرم‌افزار در واقع شبکه‌های اجتماعی-فنی هستند و توپولوژی در دو سطح با ظرفیت انسانی برهم‌کنش دارد. نخست، «ظرفیت داخلی تیم»: اثر متقابل پیوند نزدیک با تعداد توسعه‌دهندگان فعال خود بسته برابر ۰٫۰۰۴۱- است؛ یعنی پیوند نزدیک انگیزه مراقبت را بالا می‌برد اما تنها تیم‌های بزرگ‌تر توان عملیاتی پاسخ به این هشدار را دارند. دوم، «نظارت به ارث‌رسیده از اکوسیستم»: اثر متقابل پیوند نزدیک با میانگین توسعه‌دهندگان هر وابستگی برابر ۰٫۰۰۹۴- است؛ زیرا وابستگی‌های بسیار درهم‌تنیده معمولاً اجزای مرکزی و پرکاربردی هستند که جوامع بزرگ‌تری از نگهدارندگان را جذب می‌کنند و نظارت امنیتی قوی‌تری دارند.',
    },
    demoCue: {
      en: 'Adjust both sliders—Focal Team Developers (0 → 300) and Avg Maintainers per Dependency (1 → 14)—and watch both Figure 2(b) and 2(c) marginal-effect markers slide deeper into the protective teal zone simultaneously.',
      fa: 'هر دو اسلایدر «تعداد توسعه‌دهندگان تیم اصلی» (۰ تا ۳۰۰) و «میانگین نگهدارندگان هر وابستگی» (۱ تا ۱۴) را تغییر دهید تا روی هر دو نمودار ۲-ب و ۲-پ ببینید چگونه شیب اثر محافظتی عمیق‌تر می‌شود.',
    },
    coreTalkingPoints: {
      en: [
        'Mechanism 1 (Internal Vigilance): TightCoupling × Developers = -0.0041*** (p < 0.01) — awareness translates into security when internal team capacity exists.',
        'Mechanism 2 (Inherited Oversight): TightCoupling × AvgDevelopersPerDep = -0.0094*** (p < 0.01) — central, shared dependencies attract stronger upstream scrutiny.',
        'Theoretical breakthrough: Refines classic modularity dogma by specifying exact structural and human boundary conditions under which tight coupling helps.',
      ],
      fa: [
        'سازوکار اول (هوشیاری داخلی): ضریب متقابل با توسعه‌دهندگان تیم برابر ۰٫۰۰۴۱- (p < 0.01)؛ انگیزه امنیتی زمانی ثمر می‌دهد که ظرفیت داخلی تیم کافی باشد.',
        'سازوکار دوم (نظارت اکوسیستمی): ضریب متقابل با میانگین نگهدارندگان هر وابستگی برابر ۰٫۰۰۹۴- (p < 0.01)؛ گره‌های مرکزی شبکه از نظارت جمعی قوی‌تر بهره می‌برند.',
        'دستاورد نظری: دیدگاه سنتی مبنی بر «همیشه مضر بودن پیوند نزدیک» را با تعیین دقیق شرایط مرزی ساختاری و انسانی بازتعریف می‌کند.',
      ],
    },
    transition: {
      en: 'Now let us zoom back into Complexity itself. Not all dependencies carry equal risk—does the shape of complexity, wide versus deep, matter?',
      fa: 'اکنون دوباره روی خودِ «پیچیدگی» متمرکز شویم. آیا همه وابستگی‌ها ریسک یکسانی دارند، یا شکل هندسی شبکه—عریض در برابر عمیق—تفاوت اساسی ایجاد می‌کند؟',
    },
  },
  {
    slideId: 8,
    title: {
      en: 'Slide 8: Structural Anatomy of Complexity — Depth Beats Width',
      fa: 'اسلاید ۸: کالبدشکافی ساختاری پیچیدگی — عمق بسیار پرریسک‌تر از عرض است',
    },
    durationMin: 2,
    opening: {
      en: 'Drawing from organizational and supply-network theory, the authors decompose overall complexity into two geometric dimensions: Horizontal Complexity (width), defined as the count of direct tier-1 dependencies, and Vertical Complexity (depth), defined as the maximum path length or number of tiers in the dependency tree. Column 4 of Table 4 delivers a striking quantitative contrast. Adding one direct tier-1 dependency raises vulnerability odds by 1.6% (β = 0.0159). Adding just one tier of depth—making the supply chain one hop deeper—raises vulnerability odds by 9.4% (β = 0.0894), nearly six times stronger per unit! Deep indirect tiers are "out of sight, out of mind," compounding hidden risk far beyond direct imports.',
      fa: 'نویسندگان با الهام از نظریه شبکه‌های سازمانی و تأمین، پیچیدگی کل را به دو بُعد هندسی تفکیک می‌کنند: «پیچیدگی افقی» (عرض شبکه یا تعداد وابستگی‌های مستقیم لایه ۱) و «پیچیدگی عمودی» (عمق شبکه یا بیشینه طول مسیر و تعداد لایه‌ها). ستون ۴ جدول ۴ تفاوت عددی چشمگیری را آشکار می‌کند: افزودن یک وابستگی مستقیم در لایه اول شانس آسیب‌پذیری را ۱٫۶ درصد افزایش می‌دهد (ضریب ۰٫۰۱۵۹)، در حالی که تنها یک لایه عمیق‌تر شدن شبکه، شانس آسیب‌پذیری را ۹٫۴ درصد بالا می‌برد (ضریب ۰٫۰۸۹۴)—یعنی تقریباً ۶ برابر قوی‌تر به ازای هر واحد! لایه‌های عمیق غیرمستقیم از دید توسعه‌دهنده پنهان می‌مانند و ریسک را به‌شدت انباشته می‌کنند.',
    },
    demoCue: {
      en: 'Click the preset "Flat & Wide (W=12, D=2)" versus "Deep & Nested (W=3, D=8)" in the interactive Graph Anatomy Comparator. Even though both graphs look modest, point out how the odds multiplier jumps dramatically in the Deep & Nested configuration.',
      fa: 'در مقایسه‌گر تعاملی گراف، بین دو پیش‌تنظیم «تخت و عریض (عرض ۱۲، عمق ۲)» و «عمیق و تو در تو (عرض ۳، عمق ۸)» جابه‌جا شوید تا دانشجویان ببینند با وجود ظاهر ساده‌تر در لایه اول، ضریب ریسک در ساختار عمیق چگونه جهش می‌کند.',
    },
    coreTalkingPoints: {
      en: [
        'Horizontal Complexity (Width, direct deps): β = +0.0159*** → +1.6% vulnerability odds per additional direct dependency (Mean = 11.91).',
        'Vertical Complexity (Depth, max path length): β = +0.0894*** → +9.4% vulnerability odds per additional tier (Mean = 10.95, Max = 37).',
        'Architectural guidance: Flattening dependency graphs—favoring simpler, direct packages over deeply nested chains—yields disproportionately high security gains.',
      ],
      fa: [
        'پیچیدگی افقی (عرض / وابستگی‌های مستقیم): ضریب ۰٫۰۱۵۹+ ← افزایش ۱٫۶ درصدی شانس آسیب‌پذیری به ازای هر وابستگی مستقیم (میانگین ۱۱٫۹۱).',
        'پیچیدگی عمودی (عمق / بیشینه طول مسیر): ضریب ۰٫۰۸۹۴+ ← افزایش ۹٫۴ درصدی شانس آسیب‌پذیری به ازای هر لایه اضافی (میانگین ۱۰٫۹۵ و حداکثر ۳۷).',
        'توصیه معماری: مسطح‌سازی درخت وابستگی (انتخاب بسته‌های ساده‌تر و مستقیم‌تر به‌جای زنجیره‌های عمیق) بیشترین بازده امنیتی را دارد.',
      ],
    },
    transition: {
      en: 'Let us close by translating these complex-network discoveries into concrete engineering workflows, SOC triage rules, and open questions for future research.',
      fa: 'در اسلاید پایانی، این یافته‌های شبکه‌های پیچیده را به راهکارهای عملی برای مهندسان نرم‌افزار، تحلیلگران مراکز عملیات امنیت (SOC) و مسیرهای پژوهش آینده تبدیل می‌کنیم.',
    },
  },
  {
    slideId: 9,
    title: {
      en: 'Slide 9: Strategic Implications, SBOM Governance & Limitations',
      fa: 'اسلاید ۹: پیامدهای راهبردی، حاکمیت SBOM و محدودیت‌های پژوهش',
    },
    durationMin: 2,
    opening: {
      en: 'What should practitioners and researchers take away from this study? First, Software Bills of Materials (SBOMs) and OpenSSF Scorecards are necessary starting points, but flat ingredient lists ignore network topology. Next-generation security tooling must score graph depth, coupling density, and the 200-dependency danger threshold. Second, for SOC analysts—82% of whom prioritize proactive threat hunting—flagging packages that are simultaneously complex (>200 dependencies) and tightly coupled provides a principled triage rule. Third, developers should flatten deep dependency chains and audit maintainer vitality across their graph. Finally, the authors note key frontiers: studying realized exploits, node-level heterogeneity, non-uniform modularity interface costs, and commercial ecosystems beyond JavaScript and Rust.',
      fa: 'دستاورد عملی این مقاله برای صنعت و پژوهش چیست؟ نخست آنکه فهرست‌های قطعات نرم‌افزار (SBOM) و ابزارهایی مانند OpenSSF Scorecard نقطه شروع خوبی هستند اما فهرست‌های مسطح بدون در نظر گرفتن توپولوژی شبکه کافی نیستند؛ نسل بعدی ابزارها باید عمق گراف، پیوند نزدیک و آستانه خطر ۲۰۰ وابستگی را محاسبه کنند. دوم، برای تحلیلگران SOC—که ۸۲ درصد آن‌ها اولویتشان شکار پیشگیرانه تهدید است—شناسایی بسته‌هایی که همزمان بالای ۲۰۰ وابستگی و پیوند نزدیک بالا دارند یک معیار دقیق اولویت‌بندی ایجاد می‌کند. سوم، توسعه‌دهندگان باید درخت وابستگی را مسطح کنند و پویایی جامعه نگهدارندگان را ممیزی نمایند. در پایان، بررسی اکسپلویت‌های واقعی، ویژگی‌های سطح گره و نرم‌افزارهای تجاری فراتر از جاوااسکریپت و Rust از مسیرهای پژوهشی آینده است.',
    },
    demoCue: {
      en: 'Click through the three presets in the interactive Topology Triage Calculator ("Lean Core Library", "Deeply Nested Service", "Enterprise Monorepo") to show how the paper’s coefficients translate into live, actionable risk profiles before opening the floor to questions.',
      fa: 'در ماشین‌حساب ارزیابی ریسک توپولوژیک روی سه سناریوی آماده («کتابخانه هسته سبک»، «سرویس عمیق و تودرتو» و «مونوریپوی سازمانی») کلیک کنید تا تبدیل مستقیم ضرایب مقاله به دستورالعمل عملی برای کلاس نمایش داده شود و سپس بحث و پرسش‌وپاسخ را آغاز کنید.',
    },
    coreTalkingPoints: {
      en: [
        'Upgrade SBOMs & OpenSSF Scorecards from flat dependency inventories to topology-aware network risk graphs.',
        'SOC Triage Rule: Prioritize packages exceeding 200 total dependencies combined with high tight coupling or deep vertical tiers.',
        'Limitations & Future Work: Focuses on disclosed vulnerabilities (not realized exploits), uniform dependency costs, and open-source JS/Rust ecosystems.',
      ],
      fa: [
        'ارتقای SBOM و OpenSSF Scorecard از فهرست‌های ساده به گراف‌های ریسک آگاه از توپولوژی شبکه.',
        'قانون تریاژ SOC: اولویت‌بندی بسته‌هایی با بیش از ۲۰۰ وابستگی همزمان با پیوند نزدیک بالا یا عمق لایه‌ای زیاد.',
        'محدودیت‌ها و پژوهش آینده: تمرکز بر آسیب‌پذیری‌های افشاشده (نه حملات اجراشده)، فرض هزینه یکنواخت برای وابستگی‌ها و اکوسیستم متن‌باز JS و Rust.',
      ],
    },
    transition: {
      en: 'Thank you for your attention. The slides and simulations remain interactive—I welcome your questions and discussion.',
      fa: 'از توجه شما سپاسگزارم. اسلایدها و شبیه‌سازها همچنان تعاملی هستند؛ مشتاق شنیدن پرسش‌ها و دیدگاه‌های شما هستم.',
    },
  },
];
