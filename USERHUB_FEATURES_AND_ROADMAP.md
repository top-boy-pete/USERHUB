# USERHUB Features and Product Roadmap

> **Status:** Product proposal. The features and roadmap below are planned ideas, not a description of functionality already implemented.

## 1. Product vision

USERHUB is a student-learning and school-orchestration platform for secondary schools in and around Masaka, Nasarawa State, Nigeria. It aims to help students build practical IT skills through structured lessons, hands-on practice, feedback, and coaching from teachers, vetted external advisors, and carefully supervised AI tools.

The platform should work well on mobile devices and under limited or inconsistent internet connectivity. It should complement schools' existing teaching rather than assume every student has a personal computer or constant broadband access.

## 2. Users and roles

- **Students** learn, practise, submit work, and track their progress.
- **Teachers** manage classes, teach lessons, assign work, and give feedback.
- **School administrators** manage school accounts, users, classes, and reports.
- **External advisors** provide approved coaching and feedback within school-defined boundaries.
- **Parents or guardians** may receive appropriate progress updates, subject to school policy and consent.
- **USERHUB operators** support the platform, configure schools, and oversee platform-level safety and operations.

Access to student information should be limited by role and school. Students should not have public profiles by default.

## 3. Feature catalogue

### 3.1 Accounts, schools, and student records

- Account creation and sign-in for students, teachers, administrators, and approved advisors.
- School, class, and student roster management.
- Student profiles containing learning goals, interests, course enrolments, and learning records.
- Role-based permissions and school-level data separation.
- Account recovery and secure session management.
- Teacher notes and support plans with restricted access.
- Student record export and correction workflows for authorized school staff.
- Optional guardian contact and communication settings where schools choose to use them.

### 3.2 Courses and curriculum

- Organized courses and learning paths, starting with practical digital literacy and introductory programming.
- Topics may include computer basics, file management, productivity tools, internet research, online safety, coding fundamentals, web development, and project planning.
- Lessons with written instructions, examples, diagrams, short videos, and downloadable resources.
- Quizzes and knowledge checks.
- Course prerequisites and progress indicators.
- Teacher tools to create, edit, sequence, and assign lessons.
- Ability to map lessons to a school's timetable and relevant curriculum expectations.
- Localized examples and projects based on problems students recognize in their schools and communities.

### 3.3 Online classes and communication

- Class announcements, schedules, and learning resources.
- Live online class links using an integrated video-meeting service.
- Recorded lesson links or teacher-provided lesson summaries.
- Class discussion spaces and question threads.
- Teacher-student messaging within school-controlled settings.
- Session booking and scheduling for teacher or advisor coaching.
- Notifications for new assignments, feedback, schedule changes, and upcoming sessions.
- Moderation and reporting tools for inappropriate content or contact.

### 3.4 Practice, assignments, and projects

- Assignments with instructions, due dates, rubrics, and submission formats.
- Quizzes and short practice activities.
- Guided coding exercises, including in-browser practice where practical.
- Step-by-step projects with milestones and checkpoints.
- Hints and learning resources attached to exercises.
- Project submission through text, links, or file uploads.
- Teacher and advisor feedback, including rubric-based assessment.
- Resubmission and revision history.
- Student portfolio of selected completed work.
- Peer collaboration on teacher-approved group projects.
- Clear attribution expectations for external resources and AI assistance.

### 3.5 Progress and reporting

- Student view of enrolled courses, completed lessons, upcoming work, and feedback.
- Teacher view of class participation, assignment completion, quiz results, and project progress.
- School administrator summaries across classes and courses.
- Attendance records for scheduled online sessions, where appropriate.
- Progress indicators that help teachers identify students who may benefit from support.
- Reports on participation, course completion, and student-created projects.
- Downloadable or printable reports for authorized staff.
- Data-informed support should assist teacher judgment, not make opaque high-impact decisions about students.

### 3.6 Coaching and external advisors

- Advisor profiles reviewed and approved by the school or platform.
- Advisor availability and booking requests.
- School-approved coaching sessions, with clear participant roles and session purpose.
- Feedback on student projects and learning goals.
- Teacher oversight and escalation routes for concerns.
- Communication boundaries designed to protect minors.
- Advisor access limited to students and materials relevant to an approved session.
- Record of session dates and relevant learning outcomes, without unnecessary sensitive details.

### 3.7 AI learning assistant

- Explanations of course concepts using age-appropriate language.
- Guided hints and questions rather than simply completing assessed work.
- Coding concept explanations and debugging support.
- Practice questions adjusted to the course or student's current learning level.
- Encouragement to check answers and explain reasoning.
- Teacher-visible controls for enabling or limiting AI features by class or activity.
- Usage limits and clear indicators when a response is AI-generated.
- Safety controls for inappropriate requests and a way to report problematic responses.
- Student guidance on responsible AI use, accuracy, privacy, and attribution.
- AI should not replace teacher assessment or make consequential decisions about students.

### 3.8 Low-bandwidth and accessibility

- Mobile-first, responsive web interface.
- Progressive Web App (PWA) capabilities where supported.
- Lightweight pages and compressed images and media.
- Downloadable lessons, worksheets, and other teacher-approved materials.
- Caching of selected learning resources for later access.
- Upload handling that can recover from interrupted connections where feasible.
- Text alternatives, captions or transcripts for media where available.
- Readable typography, clear navigation, and keyboard-accessible controls.
- Shared-device safeguards, including clear sign-out and privacy-conscious session behavior.
- Design that does not assume each student owns a computer or has reliable internet access.

### 3.9 Platform administration and operations

- School onboarding and configuration.
- User, role, course, and content administration.
- Advisor approval and account suspension controls.
- Platform health monitoring, backups, and recovery procedures.
- Audit records for sensitive administrative actions.
- Support and incident-reporting workflows.
- Configurable retention and deletion processes for student data.
- Usage and reliability metrics that avoid exposing unnecessary personal information.

## 4. Proposed architecture and technology

Start with a **modular monolith**: a single deployable application with distinct feature modules. This keeps initial development and operations manageable while leaving room to separate components later if usage justifies it.

```text
Student / Teacher / Administrator / Advisor
                     |
                     v
       Responsive web app / installable PWA
                     | HTTPS
                     v
                Application API
     +---------------+-------------------+
     |               |                   |
 Accounts &      Learning &          Coaching &
 permissions     assignments         AI integration
     |               |                   |
     +---------------+-------------------+
                     |
         +-----------+-----------+
         |                       |
         v                       v
    PostgreSQL             Object storage
         |
         v
 Optional background jobs for notifications,
 reports, and other asynchronous work
```

### Suggested stack

- **Frontend:** Next.js and TypeScript for the responsive web application and PWA experience.
- **Backend:** Django and Django REST Framework for the API, permissions, data model, and administrative workflows.
- **Database:** PostgreSQL for school, user, course, assignment, and progress records.
- **File storage:** S3-compatible object storage for lesson media and student submissions.
- **Background jobs:** Celery and Redis when asynchronous notifications or report generation are needed.
- **Live classes:** Integrate an established video-meeting service rather than building video infrastructure initially.
- **AI:** Access an AI provider through the backend so credentials, safety checks, and usage limits remain server-side.
- **Hosting:** Managed application hosting and managed PostgreSQL to reduce maintenance for the initial team.

Technology choices should be confirmed against the team's skills, expected costs, connectivity, and hosting options before implementation.

## 5. Roadmap

The phases are ordered by dependency and learning value, not by fixed dates. Each phase should be validated with students and school staff before expanding.

### Phase 0: Discovery and safeguarding

- Confirm requirements with students, teachers, school leaders, parents or guardians, and potential advisors.
- Identify available devices, connectivity patterns, school schedules, and existing curriculum requirements.
- Define student-data access, consent, retention, safeguarding, and incident-response policies.
- Select hosting and video-meeting providers after assessing cost, reliability, and applicable data-protection obligations.
- Create initial product flows and test them with representative users.

**Exit check:** Schools agree on the first learning use case, access rules, and a feasible pilot group.

### Phase 1: Foundational MVP

- School, class, and user setup.
- Student, teacher, and school administrator roles.
- Basic sign-in, permissions, and school-level separation.
- Course and lesson catalogue.
- Teacher-created assignments and quizzes.
- Student submissions and teacher feedback.
- Basic course progress and class dashboard.
- Responsive interface and downloadable learning materials.
- Initial practical digital-literacy and beginner-programming content.

**Exit check:** A pilot class can complete a lesson, practise a skill, submit work, and receive teacher feedback.

### Phase 2: Projects and low-connectivity improvements

- Guided projects with checkpoints and rubrics.
- Student portfolio.
- Improved mobile performance and offline access to selected resources.
- Compressed media, interrupted-upload handling, and shared-device safeguards.
- Expanded teacher reporting and progress indicators.
- Feedback from pilot schools incorporated into navigation and lesson workflows.

**Exit check:** Students can complete and present a practical project, including when connectivity is unreliable.

### Phase 3: Online teaching and coaching

- Class schedules, announcements, and notifications.
- Integration with a video-meeting service.
- Booking and records for teacher coaching sessions.
- Advisor onboarding, vetting, permissions, and school-supervised session workflow.
- Moderation, reporting, and escalation procedures tested with school staff.

**Exit check:** Schools can run supervised online classes and approved coaching sessions safely.

### Phase 4: AI learning support

- Backend integration for the AI tutor.
- Concept explanations, guided hints, and debugging help for selected lessons.
- Teacher controls, age-appropriate safeguards, usage limits, and student disclosure.
- Reporting and review process for problematic AI responses.
- Pilot evaluation of learning usefulness, accuracy, cost, and safety.

**Exit check:** Teachers and students find the assistant useful, and the school is comfortable with its safeguards and operating cost.

### Phase 5: Expansion and improvement

- Additional courses and more advanced programming paths.
- More project templates and community-relevant challenges.
- Optional guardian progress updates based on school policy and consent.
- Improved school-level reporting and curriculum mapping.
- Additional language and accessibility support based on user feedback.
- Integrations with other school systems only where a clear need exists.
- Consider separating services or adding infrastructure only when measured scale or reliability needs justify it.

**Exit check:** Expansion is guided by evidence of student participation, learning progress, teacher adoption, safety, and sustainable operating costs.

## 6. Success measures

Track a small set of useful measures and review them with participating schools:

- Student enrolment and active participation.
- Lesson and assignment completion.
- Student ability to complete practical projects and explain their work.
- Time from submission to teacher feedback.
- Teacher and student satisfaction.
- Participation across different devices and connectivity conditions.
- Advisor-session completion and safety reports.
- AI usage, reported issues, and estimated operating cost.
- Platform reliability and recovery from service interruptions.

Measures should support improvement and should not be used in isolation to rank students or make high-impact decisions.

## 7. Principles and non-goals for the first release

- Prioritize practical learning, feedback, and teacher adoption over feature count.
- Protect student privacy and make access rules understandable.
- Keep core learning usable on phones and with limited connectivity.
- Use external services for complex capabilities such as live video when appropriate.
- Do not begin with microservices, a custom video platform, or automated high-stakes student scoring.
- Treat AI as optional learning support, not a replacement for teachers.
