// Where the GPU & Kubernetes cost review buttons lead: the contact form with that topic chosen
// (ContactActions NEED_KEYS "gpu-cost"). A plain module, so server pages and client components share it.
export const GPU_REVIEW_ROUTE = "/contact/?need=gpu-cost#project-form";
// The AWS cost audit: its own page, and the contact form with the cloud cost audit chosen (NEED_KEYS "audit", the
// value every cost-audit-cta button already uses)
export const COST_AUDIT_ROUTE = "/cloud-costs/aws-cost-audit";
export const COST_AUDIT_FORM = "/contact/?need=audit#project-form";
