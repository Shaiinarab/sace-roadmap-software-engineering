# Software Engineering in 2026 — مسیر حرفه‌ای و کم‌هزینه برای دانشجوی ایرانی

**Task:** deep-research-2026  
**Checked:** 2026-12-25  
**مخاطب:** دانشجوی ایرانی با بودجه محدود، بدون کارت بین‌المللی و بدون KYC

## خلاصه اجرایی

بهترین مسیر برای این مخزن یک مسیر مهندسی نرم‌افزار قابل ارائه است، نه فهرست بلند فریم‌ورک‌ها. هسته باید این باشد:

**Linux/CLI → Git → برنامه‌نویسی و طراحی → SQL → تست → API → CI/CD → استقرار، امنیت و مشاهده‌پذیری.**

برای پروژه capstone، stack پیشنهادی قابل دفاع و مدرن است:

- **TypeScript 7.1.2** برای قراردادهای type-safe، frontend و tooling.
- **Go 1.27.5** برای API و سرویس backend.
- **htmx 4.0.2** برای progressive enhancement و تعامل HTML-first؛ نه برای ساخت SPA.
- PostgreSQL، Docker Engine، GitHub Actions، OpenTelemetry و OWASP ASVS.

این stack برای مرحله‌های مقدماتی اجباری نیست. ابتدا Git، SQL، HTTP و تست را یاد بگیر؛ سپس آن را در پروژه پایانی به کار ببر.

**دسترسی ایران:** اسناد عمومی در ۲۰۲۶-۱۲-۲۵ بررسی شدند. دسترسی شبکه‌ای از داخل ایران آزمایش نشده و برای سرویس‌های میزبانی‌شده OPEN است. برای مطالعه مستندات، هیچ‌کدام از منابع جدول به کارت یا KYC نیاز ندارند؛ GitHub Skills برای تمرین تعاملی حساب رایگان می‌خواهد.

## الف) ده منبع رایگان و قابل استفاده

| منبع | کاربرد | هزینه/حساب | ایران | بررسی |
|---|---|---|---|---|
| [TypeScript Handbook](https://www.typescriptlang.org/docs/) و [TypeScript 7.1.2](https://github.com/microsoft/TypeScript/releases/tag/v7.1.2) | type system، narrowing، generics، modules، compiler و strict checking | مستندات و compiler متن‌باز؛ رایگان؛ بدون حساب | OPEN | 2026-12-25 |
| [Go Tour](https://go.dev/tour/welcome/)، [Go Documentation](https://go.dev/doc/) و [Go 1.27 release history](https://go.dev/doc/devel/release) | زبان، concurrency، context، errors، testing، modules و استاندارد library | رایگان و متن‌باز؛ بدون حساب | OPEN | 2026-12-25 |
| [htmx 4 documentation](https://four.htmx.org/docs/) | HTML-first UI، request/response، fragments، events و progressive enhancement | htmx 4.0.2، MIT؛ بدون حساب؛ self-hosting ممکن | OPEN | 2026-12-25 |
| [GitHub Skills](https://github.com/skills/introduction-to-github) | GitHub flow، issue، branch، commit، PR و review با تمرین عملی | رایگان؛ حساب GitHub برای تمرین لازم؛ کارت لازم نیست | OPEN | 2026-12-25 |
| [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web) | HTML، CSS، JavaScript، HTTP، browser APIs و accessibility | رایگان؛ بدون حساب | OPEN | 2026-12-25 |
| [PostgreSQL Documentation](https://www.postgresql.org/docs/current/) | SQL، schema، index، transaction، query plan و security | رایگان و متن‌باز؛ بدون حساب | OPEN | 2026-12-25 |
| [Docker Get Started](https://docs.docker.com/get-started/) | image، container، volume، network و reproducible local environment | مستندات رایگان؛ Docker Engine روی Linux متن‌باز؛ Docker Desktop شرایط مجوز جدا دارد | OPEN | 2026-12-25 |
| [GitHub Actions Documentation](https://docs.github.com/en/actions) | CI، workflow، secrets، artifact، permissions و deployment | مستندات رایگان؛ حساب GitHub برای اجرا لازم؛ quota به plan/repo بستگی دارد | OPEN | 2026-12-25 |
| [OWASP ASVS 5.0](https://github.com/OWASP/ASVS) | الزامات قابل آزمون امنیت اپلیکیشن؛ مناسب design review و acceptance criteria | رایگان؛ CC BY-SA 4.0؛ بدون حساب برای مطالعه | OPEN | 2026-12-25 |
| [OpenTelemetry Documentation](https://opentelemetry.io/docs/) | traces، metrics، logs، context propagation و vendor-neutral observability | متن‌باز و رایگان؛ بدون حساب | OPEN | 2026-12-25 |

### منابع تکمیلی

- [DORA 2025 — State of AI-assisted Software Development](https://dora.dev/research/2025/dora-report/) — رایگان؛ AI را تقویت‌کننده توان و ضعف سیستم تیم می‌داند، نه راه‌حل خودکار کیفیت.
- [Model Context Protocol specification](https://modelcontextprotocol.org/specification/2026-07-28/basic) — استاندارد عمومی اتصال مدل‌ها به ابزارها و منابع؛ رایگان، اما پیاده‌سازی باید permission و authorization دقیق داشته باشد.
- [OWASP Top 10:2025](https://owasp.org/www-project-top-ten/) — سند آگاهی‌بخشی امنیت وب؛ برای کنترل قابل‌راستی‌آزمایی، ASVS را هم استفاده کن.

## ب) تغییرات مهم ۲۰۲۴ تا پایان ۲۰۲۶

### ۱. TypeScript 7 و compiler جدید

TypeScript 7.1.2 در ۱۷ دسامبر ۲۰۲۶ منتشر شده است. این یک release واقعی و قابل pin کردن است، نه preview. برای پروژه آموزشی، strict mode، noUncheckedIndexedAccess، exactOptionalPropertyTypes و type-safe API contracts را آموزش بده؛ صرفاً عدد نسخه را بالا بردن ارزش آموزشی ندارد.

### ۲. Go 1.27

Go 1.27.0 در ۱۹ اوت ۲۰۲۶ منتشر شد و Go 1.27.5 در ۸ دسامبر ۲۰۲۶ شامل اصلاحات امنیتی و bug fix در چند بخش استاندارد library از جمله encoding/json و net/http است. برای پروژه Go، patch version را pin کن و `go test ./...`، `go vet ./...`، تست race در کد concurrent و fuzz test برای parser/ورودی‌های مرزی را متناسب با پروژه قرار بده. لازم نیست همه ابزارها را از مرحله اول آموزش بدهی.

### ۳. htmx 4

مستندات رسمی htmx 4.0.2 را نشان می‌دهد. htmx یک فایل JavaScript مستقل و بدون dependency است؛ می‌توان آن را self-host کرد. ارزش آموزشی آن در HTML-first و progressive enhancement است: server HTML برمی‌گرداند و htmx فقط interaction را تقویت می‌کند. آن را برای هر پروژه یا بدون endpoint سروری اضافه نکن.

### ۴. AI-assisted development و harness engineering

AI کدنویسی، تولید تست و code review را سریع‌تر می‌کند، اما خروجی fluent به معنی خروجی درست نیست. DORA 2025 نتیجه می‌گیرد AI نقاط قوت و ضعف سیستم موجود را تقویت می‌کند. بنابراین quality gate، تست، review، observability و release discipline باید قبل از افزایش استفاده از AI وجود داشته باشند.

### ۵. امنیت نرم‌افزار و زنجیره تأمین

- **OWASP Top 10:2025** یک سند آگاهی‌بخشی است، نه checklist جامع انطباق. نسخه ۲۰۲۵ دسته مستقل A03 برای Software Supply Chain Failures را اضافه کرده و A10 را به Mishandling of Exceptional Conditions اختصاص داده است.
- **OWASP ASVS 5.0.0** در ۳۰ مه ۲۰۲۵ منتشر شد. بر خلاف Top 10، ASVS الزامات قابل آزمون برای کنترل‌های امنیتی برنامه ارائه می‌دهد. برای یک capstone کوچک، یک زیرمجموعه متناسب از الزامات انتخاب کن؛ ادعای «گواهی ASVS» نکن.
- **SLSA 1.2** در ۲۴ نوامبر ۲۰۲۵ منتشر و Approved شد. افزوده شدن Source Track یعنی provenance فقط درباره artifact ساخته‌شده نیست؛ اعتماد به فرآیند مدیریت و بازبینی source code نیز بخشی از زنجیره تأمین است.
- **OpenSSF Scorecard** می‌تواند چندین رفتار امنیتی مخزن و وابستگی‌ها را با heuristicهای قابل توضیح ارزیابی کند؛ امتیاز کل آن گزارش قطعی امنیت یا گواهی انطباق نیست. checkهای منفرد و false positive/false negativeها را بررسی کن.
- مستندات GitHub درباره **artifact attestations** توضیح می‌دهند که attestation ادعای رمزنگاری‌شده درباره منشأ build یا SBOM است؛ این مدرک کمک می‌کند منشأ artifact بررسی شود، اما به‌تنهایی امن بودن artifact را تضمین نمی‌کند.

### ۶. Observability و عملیات

- OpenTelemetry یک چارچوب vendor-neutral برای تولید، جمع‌آوری و export کردن traces، metrics و logs است. در پروژه آموزشی ابتدا فقط یک request end-to-end را trace کن؛ dashboard پیچیده یا چند سرویس را پیش‌نیاز نکن.
- مشخصات OpenTelemetry در ۱۸ دسامبر ۲۰۲۶ به نسخه 1.64.0 رسید. در مسیر آموزشی، مفهوم semantic conventions و compatibility مهم‌تر از حفظ کردن شماره نسخه است.

### ۷. AI در مهندسی نرم‌افزار

- DORA 2025 گزارش می‌کند AI عمدتاً نقش amplifier دارد و بازده استفاده به کیفیت سیستم کاری، بازخورد، تست و همکاری تیم وابسته است. گزارش پژوهشی DORA را research report بدان، نه یک استاندارد رسمی یا قانون علّی برای هر تیم.
- برای کار روزمره، AI می‌تواند تست، خلاصه PR یا نقد طراحی پیشنهاد دهد؛ اما نتیجه باید با اجرای واقعی، source code و review انسانی بررسی شود.

## پ) بررسی مخزن و سایت

### وضعیت زنده

https://shaiinarab.github.io/sace-roadmap-software-engineering/ در ابزار مرور این بررسی قابل دریافت نبود. آخرین workflow اصلی GitHub Pages در commit f394b62f565768688a89ac7e1439fcf901a67494 موفق شده است. این موفقیت build/deploy را نشان می‌دهد، نه دسترسی HTTP از همه شبکه‌ها. دسترسی زنده و ایران OPEN است.

### محتوای فعلی

- track.json هشت مرحله دارد.
- مجموع زمان ثبت‌شده ۷۶ ساعت است.
- README یک چرخه شش‌هفته‌ای معرفی می‌کند؛ یعنی حدود ۱۲.۷ ساعت در هفته. این برنامه فشرده است و باید به‌عنوان intensive مشخص شود؛ برای ۶ تا ۸ ساعت در هفته، بازه ۱۰ تا ۱۳ هفته واقع‌بینانه‌تر است.
- مراحل از محیط و Git به برنامه‌نویسی، SQL، تست، API، CI/CD و تحویل می‌رسند؛ ترتیب کلی مناسب است.
- این مسیر در حال حاضر یک برنامه آموزشی static است؛ Go/TypeScript/htmx در خود سایت runtime ندارند و نباید صرفاً برای یکسان‌سازی stack به سایت اضافه شوند.

### مشکلات مستند

1. **AGENTS.md:** به فایل‌های بیرون مخزن مثل ../../AGENTS.md، ../../.agents/skills/... و /../../.openclaw/tmp/build-track.py ارجاع می‌دهد. این مسیرها در clone تازه وجود ندارند.
2. **README.md:** دستور بازسازی به اسکریپت build-track.py بیرون مخزن وابسته است. کاربر تازه‌وارد نمی‌تواند پروژه را مستقل regenerate کند.
3. **docs/todo.md:** تاریخ بررسی ۲۰۲۶-۱۲-۲۲ و شمارش روزهای باقی‌مانده قدیمی است؛ snapshot باید با تاریخ و وضعیت فعلی همگام شود.
4. **SIDEWAYS.md:** typo فارسی دارد و مسیرهای جفت/مرتبط را به URL canonical مخزن‌ها وصل نمی‌کند.
5. **llms.txt:** SACE را به‌عنوان Zand CE association معرفی می‌کند و نمایندگی رسمی موسسه را القا می‌کند؛ این هویت باید اصلاح شود.
6. **تولید صفحات:** track.json منبع داده معرفی شده، اما generator در مخزن وجود ندارد. تا وقتی generator محلی اضافه نشده، نباید ادعا کرد clean clone می‌تواند HTML را بازتولید کند.
7. **زمان‌بندی:** ۷۶ ساعت در شش هفته برای دانشجوی شاغل/دارای واحد دانشگاهی فشرده است؛ intensive و part-time باید جدا تعریف شوند.

## ت) حداقل پورتفولیوی قابل دفاع

| پروژه | خروجی | معیار پذیرش |
|---|---|---|
| ۱. CLI قابل استفاده | ابزار Go با subcommands، config، error handling و README | نصب و اجرا از clone تازه؛ تست واحد و نمونه ورودی/خروجی |
| ۲. Web app کامل | Go API + TypeScript frontend + htmx 4 + PostgreSQL | CRUD واقعی، validation، accessibility، CSRF، authorization و error states |
| ۳. API حرفه‌ای | REST API با OpenAPI، pagination، idempotency و rate limit | integration/contract tests، versioning و مستندات قابل اجرا |
| ۴. CI/CD | GitHub Actions برای lint، test، security checks و release artifact | build تکرارپذیر، least-privilege permissions و secret hygiene |
| ۵. Observability | OpenTelemetry traces/metrics/logs در یک درخواست end-to-end | trace قابل دنبال‌کردن، خطای قابل تشخیص و dashboard/گزارش ساده |
| ۶. Security review | threat model و ASVS subset برای همان اپلیکیشن | ریسک، کنترل، test evidence و محدودیت‌ها ثبت شده باشد |

یک پروژه کامل با README، test، CI و threat model از چندین clone tutorial ارزشمندتر است.

## ث) پنج روش استفاده از AI بدون واگذاری فکر

1. **Spec interviewer:** مدل فقط سوال‌های روشن‌کننده بپرسد؛ دانشجو requirements و acceptance criteria را خودش بنویسد.
2. **Test-first challenger:** از مدل بخواه edge case، failure path و test matrix پیشنهاد کند؛ implementation را دانشجو بنویسد.
3. **Adversarial code review:** مدل نقش reviewer بدبین را بگیرد و race، injection، auth bypass و data leakage را جست‌وجو کند؛ یافته‌ها باید بازتولید شوند.
4. **Explain-the-diff:** پس از هر PR، دانشجو باید بدون AI هر تغییر، trade-off و خطر را توضیح دهد.
5. **Incident simulation:** مدل نقش کاربر یا on-call engineer را بازی کند؛ دانشجو logs/traces را تحلیل و postmortem کوتاه بنویسد.

API key، secret، داده کاربر و کد محرمانه را در سرویس عمومی وارد نکن.

## چه چیزهایی در این مخزن باید تغییر کند

1. **AGENTS.md:** دستورالعمل‌ها را self-contained کن و همه workspace-relative references را حذف کن.
2. **README.md:** دستور generator خارجی را حذف یا با generator محلی جایگزین کن؛ تا آن زمان صریح بنویس که HTML خروجی committed است و clean clone آن را regenerate نمی‌کند.
3. **README.md / track.json:** برنامه شش‌هفته‌ای را intensive با ۱۲–۱۳ ساعت در هفته معرفی کن و یک part-time مسیر ۱۰–۱۳ هفته‌ای اضافه کن.
4. **docs/todo.md:** تاریخ ۲۰۲۶-۱۲-۲۵، وضعیت کارها و لینک‌های واقعی را ثبت کن؛ شمارش روزهای باقی‌مانده را از snapshot حذف کن.
5. **SIDEWAYS.md:** لینک canonical SACE Hub، Special Ops و مسیرهای مکمل را اضافه کن و typoها را اصلاح کن.
6. **llms.txt:** SACE را به‌عنوان ابتکار مستقل دانشجویی معرفی کن، نه نماینده رسمی Zand Institute.
7. **track.json:** یک capstone اختیاری Go 1.27.5 + TypeScript 7.1.2 + htmx 4.0.2 اضافه کن؛ مسیر پایه را به این stack وابسته نکن.
8. **track.json:** برای هر مرحله acceptance criteria، evidence و زمان تخمینی مستقل تعریف کن؛ صرف فهرست موضوع کافی نیست.
9. **wants/:** link-audit و local-generator را جدا نگه دار؛ این گزارش آن‌ها را انجام‌شده علامت نمی‌زند.

## منابع اولیه و نسخه‌ها

- TypeScript 7.1.2 release (2026-12-17) — https://github.com/microsoft/TypeScript/releases/tag/v7.1.2
- Go release history; Go 1.27.5 (2026-12-08) — https://go.dev/doc/devel/release
- htmx 4.0.2 official docs — https://four.htmx.org/docs/
- GitHub Skills — https://github.com/skills/introduction-to-github
- MDN Web Docs — https://developer.mozilla.org/en-US/docs/Web
- PostgreSQL docs — https://www.postgresql.org/docs/current/
- Docker Get Started — https://docs.docker.com/get-started/
- GitHub Actions docs — https://docs.github.com/en/actions
- OWASP ASVS 5.0 — https://github.com/OWASP/ASVS
- OWASP Top 10 2025 — https://owasp.org/www-project-top-ten/
- OpenTelemetry docs — https://opentelemetry.io/docs/
- DORA 2025 report — https://dora.dev/research/2025/dora-report/
- MCP specification 2026-07-28 — https://modelcontextprotocol.org/specification/2026-07-28/basic


- SLSA v1.2 specification (Approved; Source Track) — https://slsa.dev/spec/v1.2/
- SLSA v1.2 announcement (2025-11-24) — https://slsa.dev/blog/2025/11/announce-slsa-v1.2
- OpenSSF Scorecard — https://github.com/ossf/scorecard
- OWASP Top 10:2025 — https://owasp.org/Top10/2025/
- OWASP ASVS 5.0.0 (published 2025-05-30) — https://asvs.owasp.org/
- GitHub artifact attestations and supply-chain security — https://github.com/github/docs/blob/main/content/code-security/concepts/supply-chain-security/supply-chain-security.md
- OpenTelemetry specification releases (1.64.0, 2026-12-18) — https://github.com/open-telemetry/opentelemetry-specification/releases

تمام منابع در ۲۰۲۶-۱۲-۲۵ بررسی شدند؛ دسترسی ایران برای سرویس‌های میزبانی‌شده OPEN است.

**وضعیت:** گزارش پژوهشی تکمیل است. Generator محلی، live link audit و بازنویسی زمان‌بندی/track.json کارهای جداگانه‌اند.


## Documentation follow-up (2026-12-25)

- Rewrote AGENTS.md to remove inaccessible workspace paths and document the missing local generator accurately.
- Rewrote README.md with the 76-hour estimate, intensive/part-time schedule, optional TS7/Go1.27/htmx4 capstone and no-paid-tool boundary.
- Fixed SIDEWAYS.md links and the Persian typo; corrected llms.txt project identity.
- Refreshed docs/todo.md as a dated snapshot and recorded the local-generator and live-link-audit gaps.

The local generator, full HTTP link audit, curriculum capstone changes and live access from Iran remain OPEN.
