# Cybersecurity

Trust is something you engineer.

## intro

Cybersecurity protects systems and people against unwanted access, misuse and disruption. It is an ongoing engineering practice involving design, implementation, operations and human behaviour. Responsible learning starts with authorised environments and a clear understanding of what is being protected.

## meaning

Confidentiality concerns who can see information. Integrity concerns whether information and actions remain correct. Availability concerns whether a service can be used when needed. Authentication establishes identity; authorisation determines permitted actions. A secure login does not compensate for an endpoint that returns another user’s records.

## architecture

Start with assets, actors and trust boundaries. Validate inputs at entry points, authenticate requests, enforce authorisation close to sensitive operations and use narrowly scoped service identities. Protect data in transit and at rest as appropriate. Record security-relevant events without leaking secrets. Prepare a response process for compromised accounts and exposed credentials.

## concepts

Threat modelling identifies plausible abuse paths. Injection occurs when untrusted data is treated as instructions. Cross-site scripting executes unwanted code in a browser context. Broken access control exposes operations or records to the wrong actor. Encryption depends on key management. Hashing passwords requires specialised password-hashing functions rather than a fast general-purpose digest.

## applications

Security applies to web applications, hardware, cloud infrastructure and development workflows. A student project should protect stored emails just as an enterprise service should. A public API needs request limits and object-level authorisation. A device needs a secure update path. The appropriate controls depend on realistic threats and the consequences of failure.

## tools

OWASP provides educational guidance and verification resources. Browser developer tools reveal requests and headers. Static analysis can identify some dangerous patterns. Dependency scanners surface known issues. Intentionally vulnerable local applications provide legal practice environments. No scanner can establish complete security or replace a careful design review.

## beginner

Build a local application with two test users and confirm that each can access only their own records. Write tests that attempt cross-user access. Learn secure handling of cookies and environment variables. Use synthetic data and never probe a real organisation without explicit authorisation.

## intermediate

Create a threat model for a file upload workflow. Validate type, size, storage location and access rules. Add audit events and rate limits. Test path traversal and malicious metadata only in your controlled environment. Review how error messages might expose sensitive implementation details.

## advanced

Study protocol security, supply-chain risks and security architecture. Run tabletop incident exercises and assess credential rotation and recovery. Evaluate isolation between tenants and build environments. Responsible research includes a defined scope, minimal data access and coordinated reporting.

## project

Create a secure-by-design notes application in a local lab. Include authentication, object-level access tests and a documented deletion flow. Publish the threat model and remediation notes, not exploitable details of an unrelated live service. Explain residual risks after the fixes.

## limits

Security is not a permanent certification earned by installing a tool. Dependencies change, permissions drift and users encounter new abuse patterns. Obtain permission before testing, minimise collected evidence and avoid exposing affected people. Treat vulnerability reports with care and keep defensive experiments inside an agreed scope.

## References

- [OWASP web security testing guide](https://owasp.org/www-project-web-security-testing-guide/)
- [OWASP cheat sheets](https://cheatsheetseries.owasp.org/)