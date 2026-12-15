# Generative AI

From understanding information to creating something new.

## intro

Generative models produce text, images, audio and other structured outputs from learned patterns. They can make useful interfaces to information, but the model is only one component of an application. Retrieval, validation, permissions and evaluation determine whether a promising demonstration becomes a dependable tool.

## meaning

A language model estimates distributions over token sequences. Tokens can represent words, word fragments or other units. During generation, a decoding procedure selects successive tokens conditioned on the available context. This is not a search over a perfectly accurate internal database. A plausible continuation may be wrong, incomplete or unsupported even when its phrasing sounds confident.

## architecture

A document assistant receives a request, authenticates the user and retrieves passages the user is allowed to access. The application builds a prompt containing instructions and selected evidence, sends it to a model, then checks and presents the response with source references. Retrieval and model generation are separate operations. A citation should be verified against the underlying passage rather than trusted because the model produced a convincing URL.

## concepts

Transformers use attention to combine information across a sequence. Embeddings represent items as numerical vectors. A context window limits how much input and output the model can handle in one interaction; fitting inside that limit does not guarantee reliable use of every detail. Prompting changes the request context. Fine-tuning changes learned parameters. Retrieval supplies external information at inference time. These techniques solve different problems.

## applications

Useful applications include assisted document review, draft generation, semantic search and structured extraction. In an extraction task, require a schema and validate every field. In a summarisation task, compare output against source material. In a coding task, run tests and review dependencies. The appropriate interface depends on whether an error is merely inconvenient or can affect a consequential decision.

## tools

Model APIs provide hosted inference. Local runtimes can run compatible models on controlled infrastructure, subject to hardware and licence constraints. Embedding models and vector indexes support retrieval. Evaluation libraries organise test cases and scoring. Application frameworks can coordinate these pieces, but explicit data flow remains essential. Keep prompts, model identifiers and retrieval settings versioned with the application.

## beginner

Build a text summariser for public documents. Use a small, fixed test set containing short, long and ambiguous passages. Ask the system to preserve named entities and distinguish facts from speculation. Compare its output with a manual checklist. Record omitted details and unsupported additions instead of relying on a single subjective impression of fluency.

## intermediate

Create a retrieval-augmented document assistant. Chunk documents using meaningful boundaries, attach source metadata and compare lexical retrieval with embeddings. Measure retrieval quality before evaluating answer quality. Include questions with no answer in the corpus and require the system to say that evidence is missing. Test access filtering before any retrieved text reaches the model.

## advanced

Study reranking, structured generation, multimodal evaluation and inference efficiency. Measure quality against latency and token cost under realistic workloads. Compare fine-tuning with improving retrieval before committing to an expensive training process. Design adversarial tests for indirect prompt injection in documents. Treat any content retrieved from outside the application as data rather than new instructions.

## project

Build a public handbook assistant that returns short answers and supporting passages. Include a source viewer, a refusal when evidence is absent, and a feedback control for reporting unsupported claims. Create a regression set from these reports. Do not upload private handbooks to a hosted provider until the relevant data handling and access requirements have been reviewed.

## limits

Hallucinations, prompt injection, training-data uncertainty and unstable output formats require active mitigation. Low sampling temperature is not a truth guarantee. Sensitive prompts can appear in provider or application logs. Minimise what is sent, redact unnecessary identifiers and give users an honest description of where processing occurs. Establish cost limits and graceful fallbacks for slow or unavailable inference.

## References

- [Hugging Face course](https://huggingface.co/learn/llm-course/chapter1/1)
- [OpenAI documentation](https://platform.openai.com/docs/overview)