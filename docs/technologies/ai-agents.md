# AI agents

Beyond conversation. Towards intelligent action.

## intro

An agentic system can select and perform actions towards a goal, usually by combining a model with tools and a controlled execution loop. The important engineering question is not how human it appears, but which actions it may take, how success is evaluated and when a person must intervene.

## meaning

A conventional workflow follows predefined transitions. A chatbot produces conversational responses. An assistant may suggest actions for a user to approve. An agent can choose among actions based on observations and intermediate results. These categories overlap, and many dependable applications combine deterministic workflows with narrowly scoped model decisions rather than giving a model unrestricted autonomy.

## architecture

An agent loop receives a goal and context, selects an allowed tool, executes it through application code, observes the result and decides whether to continue. A controller enforces time, cost and action limits. Persistent state records completed steps and approvals. External systems remain responsible for authenticating and authorising actions; a model-generated tool request is never sufficient authority on its own.

## concepts

Tool calling produces structured requests that application code validates and executes. Memory may mean a conversation history, a summary or a separate store; each has different privacy and correctness implications. Context management chooses what the model sees now. Orchestration coordinates steps. MCP is a protocol for connecting applications with tools, resources and prompts; it does not automatically make a tool trustworthy or grant permission to use it.

## applications

A research assistant might search approved public sources and produce a referenced draft. A development assistant might propose changes in an isolated branch and run tests. An operations workflow might classify a request, gather records and prepare an action for review. Sending messages, changing permissions or spending money should have explicit controls appropriate to their consequences.

## tools

Tool schemas describe callable operations. Workflow engines provide durable execution and retries. Model APIs produce action proposals. MCP clients and servers standardise some integration boundaries. Tracing systems record tool use, failures and timings. Sandboxed execution can constrain code tools. No framework removes the need to define identity, permissions, approval boundaries and safe behaviour on partial failure.

## beginner

Implement a read-only assistant with two tools: search a local handbook and retrieve a named section. Reject unknown tool names and validate inputs against a schema. Limit each run to a small number of calls. Show the user which sources were accessed and test a question that cannot be answered by the available tools.

## intermediate

Add a durable task record and separate planning from execution. Introduce a proposed change that requires approval before it is applied. Test retries, duplicate tool calls and stale approvals. Make write operations idempotent where possible. Build an evaluation set with both ordinary tasks and malicious instructions embedded in tool results.

## advanced

Explore multi-agent coordination only after measuring a single-agent baseline. More agents create additional communication, attribution and failure challenges. Evaluate completion quality, unnecessary tool calls, policy violations and recovery from tool failures. Run adversarial tests across permission boundaries. Keep observability data useful without recording secrets or retaining more user content than necessary.

## project

Create a repository triage assistant that reads issues and suggests labels without writing them. Compare its suggestions against a manually reviewed sample. Add an approval screen before any write operation and show exactly what will change. Measure how often reviewers correct the proposed labels, and use those errors to improve the task definition.

## limits

Agents can repeat mistakes, misunderstand tool responses and be redirected by hostile content. Long runs accumulate cost and uncertainty. Restrict tools to the task, separate untrusted text from instructions, require approvals for consequential actions and provide an immediate stop control. An audit trail should explain actions and outcomes without claiming to reveal a model’s internal reasoning.

## References

- [Model Context Protocol](https://modelcontextprotocol.io/docs/learn/architecture)
- [OWASP GenAI security project](https://genai.owasp.org/)