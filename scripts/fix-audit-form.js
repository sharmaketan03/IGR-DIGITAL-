const fs = require('fs');

let s = fs.readFileSync('components/services/AuditQuoteWidget.tsx', 'utf8');

// Replace label
s = s.replace(
  '<label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">',
  '<label htmlFor="audit-growth-budget" className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">'
);

// Replace select
s = s.replace(
  '<select\n                          value={monthlySpend}\n                          onChange={(e) => setMonthlySpend(e.target.value)}',
  '<select\n                          id="audit-growth-budget"\n                          name="growthBudget"\n                          aria-label={isPpcAudit ? "Monthly Ad Spend" : "Monthly Growth Budget"}\n                          autoComplete="off"\n                          value={monthlySpend}\n                          onChange={(e) => setMonthlySpend(e.target.value)}'
);

// In case CRLF
s = s.replace(
  '<select\r\n                          value={monthlySpend}\r\n                          onChange={(e) => setMonthlySpend(e.target.value)}',
  '<select\r\n                          id="audit-growth-budget"\r\n                          name="growthBudget"\r\n                          aria-label={isPpcAudit ? "Monthly Ad Spend" : "Monthly Growth Budget"}\r\n                          autoComplete="off"\r\n                          value={monthlySpend}\r\n                          onChange={(e) => setMonthlySpend(e.target.value)}'
);

// Also add autocomplete to email and website inputs if not present
s = s.replace('id="audit-work-email"', 'id="audit-work-email"\n                        autoComplete="email"');
s = s.replace('id="audit-website-url"', 'id="audit-website-url"\n                        autoComplete="url"');

fs.writeFileSync('components/services/AuditQuoteWidget.tsx', s, 'utf8');
console.log('Updated AuditQuoteWidget.tsx form attributes.');

