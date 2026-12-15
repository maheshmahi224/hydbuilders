# DevOps

Make delivery a dependable practice.

## intro

DevOps concerns the practices and collaboration needed to deliver and operate software reliably. Tools matter, but the core work is reducing uncertainty between a change being written and that change serving users. Build systems, deployment processes and incident learning belong in the same conversation.

## meaning

Continuous integration checks changes frequently against a shared codebase. Continuous delivery keeps software in a releasable state, while continuous deployment automatically releases qualifying changes. Infrastructure as code makes environment changes reviewable. Observability helps teams understand actual behaviour instead of guessing from whether a process is running.

## architecture

A developer proposes a change, automated checks build and test it, and an immutable artefact is produced. A deployment workflow promotes that artefact through environments with appropriate approvals. Runtime telemetry confirms health. If a release causes problems, a rollback or forward fix restores service. Database migrations require special handling because reverting code does not automatically reverse data changes.

## concepts

Containers package application processes and dependencies. Orchestrators schedule workloads across machines. CI runners execute workflow steps and must be treated as sensitive infrastructure. Secrets need controlled injection. Feature flags separate deployment from exposure. Service-level objectives connect reliability to user-visible outcomes rather than to arbitrary infrastructure metrics.

## applications

A small team can use automated linting, tests and deployment previews without operating a large cluster. A multi-service system may need coordinated rollout and tracing. Data pipelines need quality checks and replay strategies. Match operational complexity to the problem and the team’s capacity to maintain it.

## tools

Git tracks changes. CI services run checks. Docker packages compatible workloads. Kubernetes coordinates containerised services when its complexity is justified. Terraform declares infrastructure. OpenTelemetry standardises telemetry collection. Each tool should support a documented workflow, not substitute for ownership and incident procedures.

## beginner

Create a repository with a repeatable build and a CI job that runs meaningful tests. Make the workflow fail on a deliberate error. Store no secrets in source control. Document how another person can reproduce the checks locally.

## intermediate

Build an artefact once and promote it through preview and production-like environments. Add health checks, timeouts and rollback instructions. Test an incompatible configuration and verify that deployment stops safely. Introduce dependency scanning with a clear process for triaging findings.

## advanced

Investigate progressive delivery, supply-chain attestations and resilience testing. Measure recovery from failures rather than celebrating deployment frequency alone. Analyse incidents without blame while still assigning follow-up ownership. Reduce unnecessary privilege in build runners and protect release credentials from untrusted pull requests.

## project

Create a deployment pipeline for a small service with a synthetic health check and a documented rollback exercise. Simulate a broken release in a test environment. Record detection time, recovery steps and what the monitoring missed. Use the findings to improve the system.

## limits

Automation can apply mistakes quickly. Passing tests do not prove production safety. Overly broad credentials turn build systems into high-value targets. Keep changes reviewable, make destructive actions explicit and rehearse recovery. Reliability work should improve the experience of users and operators, not just produce more dashboards.

## References

- [Docker documentation](https://docs.docker.com/)
- [Kubernetes concepts](https://kubernetes.io/docs/concepts/)
- [OpenTelemetry documentation](https://opentelemetry.io/docs/)