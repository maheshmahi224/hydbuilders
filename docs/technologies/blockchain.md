# Blockchain

Shared state. Verifiable history.

## intro

A blockchain combines cryptographic links, replicated state and a consensus protocol to help participants agree on a history of updates. The design is useful in some multi-party environments, but its guarantees depend on specific assumptions about participants, software and network conditions.

## meaning

A block groups records and references a previous block through a cryptographic hash. Changing earlier data changes the expected hash relationship. That linkage helps detect modification, but it does not itself determine which history a network accepts. Consensus and validation rules provide the additional coordination needed to maintain a shared ledger among independent participants.

## architecture

A client signs a transaction and submits it to a node. The node checks basic validity and may propagate it to peers. A proposer or miner includes transactions in a candidate block. Other nodes validate the block and execute its state changes. Consensus rules determine acceptance and finality. An application should distinguish submission, inclusion and finalisation.

## concepts

Hashes map arbitrary data to fixed-size digests. Merkle trees summarise collections and support compact inclusion proofs. Proof of work ties block production to computational work; proof of stake uses stake and protocol-specific incentives and penalties. Finality describes when a result is considered settled under the protocol’s assumptions. Virtual machines execute contracts, and gas meters resource use in some networks.

## applications

Shared settlement, auditable registries and multi-party coordination are possible uses. The ledger cannot observe the physical world on its own, so claims about shipments, identities or sensor readings depend on external evidence. Evaluate who writes records, who validates them, who can correct mistakes and why participants need a common history without relying on a single operator.

## tools

A local node or development chain makes transaction execution observable. Contract test frameworks exercise state transitions and failures. Explorers provide human-readable views of chain activity. Indexing tools build application-specific datasets. Formal verification tools can reason about precisely stated properties, but they do not prove that a poorly specified product is useful or safe.

## beginner

Implement a small hash-linked ledger with ordinary objects. Modify an early record and inspect which links no longer match. Explain why recomputing all hashes is possible in this toy model and why real consensus is needed. Keep the demonstration separate from any claim to have built a secure blockchain.

## intermediate

Trace transaction execution on a local virtual machine. Test nonce handling, reverted operations and event logs. Create a simple Merkle tree and verify inclusion proofs. Compare the storage and verification costs of storing full records against storing commitments to off-chain data.

## advanced

Study safety and liveness under network partitions, validator failures and adversarial behaviour. Compare finality mechanisms and data availability assumptions. Investigate state growth, execution parallelism and light-client verification. Document the assumptions of a protocol before comparing its throughput with another network.

## project

Create an interactive ledger inspector that shows transaction data, previous hashes and verification status. Let the learner tamper with a block and then recompute the chain. Add a clear explanation that hash linkage reveals changes only relative to a trusted reference and does not prevent a single operator from rewriting everything.

## limits

Scalability, privacy and governance remain significant design constraints. Consensus cannot make incorrect real-world claims true. Replication increases the cost of deleting sensitive information. Upgrades change trust relationships. Discuss attack assumptions and recovery options rather than describing a system as unhackable or permanently immutable without qualification.

## References

- [Ethereum transactions](https://ethereum.org/developers/docs/transactions/)
- [Bitcoin developer guide](https://developer.bitcoin.org/devguide/)