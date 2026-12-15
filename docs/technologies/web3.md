# Web3

Rethinking the infrastructure of digital trust.

## intro

Web3 explores applications built around decentralised networks, cryptographic verification and programmable ownership. Cryptocurrency is one application, not a complete definition. The useful engineering question is whether a shared verification mechanism solves a real coordination problem better than a conventional service.

## meaning

Web1, Web2 and Web3 are broad historical descriptions rather than strict protocol generations. Many early websites mainly published information; later platforms made interaction and centralised services common. Web3 systems explore shared state and user-controlled signing. Real applications often mix decentralised contracts with centralised interfaces, hosting, indexing and operational support.

## architecture

A user interface asks a wallet to sign a message or transaction. A Web3 library serialises the request and communicates with an RPC endpoint. Nodes validate and propagate transactions. A network’s consensus process orders accepted updates, and a smart contract executes according to its virtual machine rules. Indexers transform chain data into query-friendly views for application interfaces.

## concepts

A private key authorises signatures; a public key supports verification. Wallets manage keys and signing flows rather than physically storing coins. Nodes verify and relay data; validators participate in consensus under network-specific rules. Oracles introduce external information. Layer 2 systems move some execution off a base chain while using particular settlement or verification arrangements. Their trust assumptions differ.

## applications

Credential verification, shared supply-chain records and auditable governance may benefit from independent verification. They still depend on the correctness of data entered and the identity of the issuer. A signed false statement remains false. Use a conventional database when one trusted organisation controls the workflow, updates need privacy, or shared consensus adds cost without solving a meaningful trust problem.

## tools

Solidity expresses contracts for compatible virtual machines. Foundry and Hardhat support development and tests. viem and ethers.js connect applications to Ethereum-compatible networks. RPC providers such as Chainstack offer node access. IPFS addresses content by its hash, but persistence requires available providers. These tools are educational references, not HydBuilders partners.

## beginner

Trace a transaction on a local development network. Write a contract that stores a small public record, test read and write operations, and inspect the emitted events. Learn key handling before using a wallet with real assets. Keep exercises on local networks or explicitly identified test networks.

## intermediate

Build a credential verifier that checks an issuer signature and revocation status. Explain which data is public and which remains off-chain. Handle rejected signatures, network changes and transaction replacement in the interface. Test contract permissions and write down the administrator’s powers before describing the system as decentralised.

## advanced

Compare rollup security models, contract upgrade mechanisms and cross-chain assumptions. Study adversarial transaction ordering and key compromise recovery. Use property-based testing and independent review for sensitive contracts. Analyse where the frontend, RPC service and indexer can censor, misreport or become unavailable even if the base network remains healthy.

## project

Prototype a public workshop credential verifier using test data. Store only minimal verification material and avoid putting personal details on an immutable ledger. Provide a plain-language explanation of issuer trust and revocation. Compare the design with a signed document verified through an ordinary website and explain the tradeoffs.

## limits

Public ledgers expose information and are difficult to correct. Key loss can remove access, while compromised keys can authorise damaging actions. Network fees and finality vary. Smart contract errors can be difficult to reverse. Never equate decentralisation with safety; specify which parties must be trusted and how the application behaves when they fail.

## References

- [Ethereum developer documentation](https://ethereum.org/developers/docs/)
- [Solidity documentation](https://docs.soliditylang.org/)