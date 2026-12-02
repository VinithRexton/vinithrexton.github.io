# TalentOS case study

This case study is based on the supplied React + TypeScript frontend source. It documents the product modules and interactive patterns visible in that implementation.

## Product scope represented
- HR overview and employee directory/profile drawer
- Recruitment pipeline and candidate stage updates
- New-hire onboarding checklists
- Attendance check-in/out, table and calendar views
- Leave requests and approvals
- Payroll rules, payroll runs and payslip calculations
- Performance goals and ratings
- Reports and analytics
- AI HR Assistant demo interactions
- Organization settings, role permissions and audit logs

## Visual system
- Primary: Talent Indigo `#5546D7`
- Ink: `#202432`
- Canvas: `#F8F9FC`
- Border: `#E3E5EC`
- Success: `#16865B`
- Attention: `#D68A19`
- Critical: `#D64B52`
- Informational: `#3478C8`
- Typography: Manrope, DM Sans, DM Mono

## Source limitations
The supplied source uses seeded demo data and React state. It includes a login preview labelled Supabase Auth, but does not demonstrate a Supabase client integration. The assistant is explicitly described as configurable demo mode and uses predefined response logic. This case study does not claim production authentication, persistent storage, secure document infrastructure, production payroll compliance or a live LLM/RAG integration.
