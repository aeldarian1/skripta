# Automation & Maintenance Runbook

**Status:** Implemented  
**Scope:** Scheduled refresh, maintenance, and health observability

---

## Overview

Skripta supports a dual-layer automation strategy:

1. **Application-level scheduling** via deployment cron jobs
2. **Database-level scheduling** via `pg_cron`

This combination ensures both product-level workflows and data maintenance tasks run reliably.

---

## Implemented Automation Layers

### 1) Scheduled API Jobs

Configured periodic execution for:

- aggregate/stat refresh workflows,
- recurring maintenance tasks,
- health status endpoints.

These jobs are externally schedulable and easy to observe in platform logs.

### 2) Database-native Scheduling (`pg_cron`)

Configured recurring DB tasks for:

- data hygiene/cleanup,
- maintenance routines,
- additional periodic optimization.

This layer remains effective even when app traffic is low.

### 3) Monitoring Surface

Admin monitoring UI and health endpoints expose:

- latest execution status,
- freshness indicators,
- operational risk signals.

---

## Operational Responsibilities

### Environment and secrets

- Keep scheduling secrets and service keys only in secure environment stores.
- Never expose privileged credentials in client-accessible code.

### Verification cadence

- Check scheduled job logs at least weekly.
- Confirm database job executions and failure rates.
- Validate freshness of cached/materialized outputs.

### Failure handling

- Keep manual execution paths available.
- Alert on repeated failures.
- Document known failure modes and rollback steps.

---

## Recommended Schedule Baseline

- Frequent lightweight refresh job (e.g., 10–15 min)
- Daily cleanup/housekeeping job
- Weekly heavier maintenance window

Schedule should be tuned to traffic profile and DB load constraints.

---

## Health Validation Checklist

- Health endpoint responds and returns expected status contract.
- Scheduled jobs execute at configured intervals.
- No sustained backlog in maintenance tasks.
- Dashboard metrics align with raw DB checks.

---

## Security Notes

- Use bearer token protection for cron-triggered API routes.
- Restrict service-role usage to server-only execution contexts.
- Log sensitive operations without leaking secret values.

---

## Summary

Automation is production-ready and structured around reliability, observability, and safe operational control. The current setup reduces manual workload while improving consistency and platform health.
