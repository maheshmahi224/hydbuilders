# Decentralised infrastructure

Infrastructure with more than one centre.

## intro

Decentralised infrastructure distributes responsibility for storage, computation, identity or coordination across multiple participants. Its value depends on the failure modes it changes. A system with many machines under one administrator is distributed, but it may still be centrally controlled.

## meaning

Distribution concerns where work happens. Decentralisation concerns how control and trust are allocated. Federation lets independently operated services communicate under shared protocols. Peer-to-peer systems can allow participants to interact directly. These models are not interchangeable, and a useful design states which entities can deny service, change rules or observe user activity.

## architecture

Clients discover peers or gateways, locate resources and verify received data. Routing, replication and availability mechanisms determine how requests are served. Identity and authorisation establish who can publish or modify records. Some networks use economic incentives; others rely on institutional cooperation or volunteer operation. A gateway can simplify access while introducing a central dependency.

## concepts

Content addressing identifies data by a digest rather than only by location. Replication creates copies; erasure coding distributes recoverable fragments. Peer discovery locates participants. Gossip protocols spread information. Eventual consistency allows replicas to converge over time. An incentive mechanism does not automatically guarantee honest behaviour, and verification of computation is a different problem from replication of storage.

## applications

Examples include resilient public archives, federated communication and shared scientific datasets. A distributed storage network may improve resilience to one host failing, while still requiring someone to keep the content available. Evaluate moderation, legal responsibility, update semantics and user support alongside protocol design.

## tools

IPFS provides content-addressed retrieval mechanisms. libp2p supports networking building blocks. Federated protocols define communication between independently managed servers. Local containers can simulate multiple peers for experiments. Observability tools are needed to inspect replication, latency and failures rather than assuming that decentralisation makes availability automatic.

## beginner

Run two local peers and publish a small public file. Retrieve it by content identifier and then stop one peer. Observe what changes when no peer retains the data. Document the distinction between a verifiable address and a persistence guarantee.

## intermediate

Build a replicated document index with explicit ownership and update rules. Introduce delayed messages and conflicting writes. Compare a central coordinator with a peer-based approach. Measure recovery time after a node disappears and explain how users learn that a record may be stale.

## advanced

Explore Byzantine behaviour, distributed identity and verifiable computation. Model censorship resistance and information leakage separately. Investigate the operational cost of repairing under-replicated data. Consider how governance decisions and software upgrades affect participants who disagree with the majority.

## project

Create a small public archive with checksums, multiple storage locations and a reproducible availability monitor. Record which provider serves each retrieval without collecting visitor identities. Compare resilience and maintenance effort against a conventional mirrored website.

## limits

Decentralisation can add latency, operational complexity and difficult moderation problems. Public content identifiers do not guarantee anonymity. Network participants may disappear or coordinate dishonestly. Explain the actual threat model and identify central dependencies in discovery, gateways, funding and software maintenance.

## References

- [IPFS concepts](https://docs.ipfs.tech/concepts/)
- [libp2p documentation](https://docs.libp2p.io/)