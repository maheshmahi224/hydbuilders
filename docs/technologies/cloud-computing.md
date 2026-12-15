# Cloud computing

The systems behind every possibility.

## intro

Cloud computing provides access to computing resources through services and APIs. It changes how teams provision infrastructure, but it does not remove architecture, security or operational responsibility. A small, understandable deployment is often a better foundation than a complex collection of managed services.

## meaning

Infrastructure services expose compute, networks and storage. Platform services manage more of the runtime. Software services expose complete applications. Serverless describes an operational model in which provisioning is abstracted, not an absence of servers. Responsibilities vary by service, so teams must understand which updates, permissions and backups remain theirs.

## architecture

A typical application receives traffic through DNS and an encrypted endpoint, runs application code, accesses a database and stores files in object storage. Queues can decouple slow work. Identity policies control access between services. Logs, metrics and traces describe operation. Backups and recovery procedures protect against errors that high availability alone does not solve.

## concepts

Regions and availability zones represent different infrastructure boundaries. Load balancing distributes requests. Autoscaling adjusts capacity within configured limits. Object storage differs from a relational database. A content delivery network caches suitable responses near users. Managed databases still require schema design, access controls, query tuning and tested recovery.

## applications

Cloud infrastructure can support websites, data pipelines, model inference and device backends. A static website may need only object hosting and a CDN. A collaborative application needs authenticated writes and persistent state. A batch analysis may benefit from short-lived compute. Choose the simplest service combination that satisfies reliability and data requirements.

## tools

Provider consoles and command-line tools expose infrastructure operations. Terraform and other infrastructure-as-code tools describe desired resources. Containers package application environments. Monitoring platforms collect telemetry. Managed databases provide persistence with service-specific guarantees. Official documentation is essential because quotas, regions and supported features change.

## beginner

Deploy a static site and inspect DNS, HTTPS and cache behaviour. Add a budget alert before experimenting with billable resources. Record how to remove everything you create. Learn the difference between public assets and secrets, and never embed privileged credentials in browser code.

## intermediate

Deploy a small API with a database and a background worker. Use least-privilege identities, encrypted connections and explicit timeouts. Add structured logs without personal data. Test restoring a backup into a separate environment and document the recovery steps.

## advanced

Model regional failure, dependency outages and uneven traffic. Compare consistency and recovery requirements before choosing multi-region designs. Measure cost per useful operation rather than only monthly spend. Evaluate supply-chain controls, workload identity and infrastructure change review.

## project

Build a reproducible deployment for a public catalogue with a static frontend and optional read-only API. Measure cache hit rates, latency and request failures. Document the smallest viable configuration and a teardown command. Include an architecture decision record explaining why each service exists.

## limits

Misconfigured permissions, exposed storage and uncontrolled consumption can cause serious problems. Provider outages remain possible. Vendor-specific features can increase migration cost. Define budgets, rotate credentials, test recovery and review data location requirements before processing sensitive information.

## References

- [AWS architecture guidance](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)
- [Azure architecture centre](https://learn.microsoft.com/en-us/azure/architecture/)