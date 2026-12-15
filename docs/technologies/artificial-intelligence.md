# Artificial intelligence

Understanding intelligence. Engineering possibility.

## intro

Artificial intelligence is a field concerned with building systems that perceive, learn, reason or act. Its significance extends beyond chatbots: an inspection camera, a route planner and a language model solve very different problems under the same broad umbrella. Understanding those differences is the first step towards choosing a useful approach.

## meaning

AI describes a collection of methods, not a single kind of machine. Machine learning is a subset that learns statistical patterns from examples. Deep learning uses multi-layer neural networks within machine learning. Generative AI describes systems that produce content, often using deep learning. These sets overlap; a rule-based planner can be AI without learning from data, and a learned classifier need not generate anything.

## architecture

A practical AI system begins with a problem definition and a measurable baseline. Data is collected with appropriate permission, checked, transformed and split into training, validation and test sets. Training adjusts model parameters to reduce a loss. Evaluation estimates performance on unseen cases. Deployment connects inference to a product workflow, while monitoring looks for data drift, failures and changes in the environment.

## concepts

Supervised learning uses labelled examples; unsupervised learning looks for structure without task labels. Reinforcement learning studies action selection through rewards and interaction. Neural networks compose learned transformations. Natural language processing handles language, while computer vision works with images and video. Neither fluent output nor high benchmark accuracy is proof of broad understanding. Performance must be measured against the actual task and its failure costs.

## applications

A maintenance team might detect unusual equipment vibrations. A document workflow might classify incoming requests before a human reviews them. A researcher might segment microscope images. Each example has a different error budget. Missing a dangerous anomaly is not equivalent to incorrectly sorting an ordinary document. Design the decision process, escalation path and evaluation data together rather than treating the model as a complete product.

## tools

Python is widely used for data preparation and experiments. PyTorch and TensorFlow provide tensor operations and automatic differentiation. Hugging Face offers model and dataset tooling. Hosted model APIs provide inference without operating all the serving infrastructure. Vector databases support similarity retrieval, while serving frameworks manage model execution and batching. These are different layers; installing a framework does not supply suitable data or a valid evaluation.

## beginner

Start with Python, arrays and basic probability. Train a small classifier on a documented public dataset. Keep one test partition untouched, compare against a simple majority-class baseline, and inspect a confusion matrix. Write down which mistakes matter and why. A small experiment with a clear evaluation is more instructive than a large model whose performance cannot be explained.

## intermediate

Build a complete inference service with a typed request schema, input limits and predictable error responses. Measure precision, recall, latency and memory use. Compare a simple linear model with a neural model under the same split. Track training configuration and dataset versions so another builder can reproduce your result. Test examples from outside the training distribution and document when the service should abstain.

## advanced

Explore calibration, distribution shift, model compression and robust evaluation. Study how batching and hardware affect throughput and tail latency. For research-oriented work, state a falsifiable hypothesis and change one variable at a time. Report uncertainty and computational cost alongside quality. A result that depends on a hidden preprocessing choice or an accidentally leaked test set is not a reliable improvement.

## project

Build a local recycling-image classifier with a carefully documented dataset. Add an uncertain category that routes low-confidence cases to review. Compare results across lighting conditions rather than reporting only overall accuracy. Publish a model card describing intended use, training data limitations and known failure cases. Do not use the prototype for safety-critical decisions.

## limits

Dataset bias, incomplete labels and spurious correlations can survive sophisticated training. Models may fail silently when inputs change. Privacy can be compromised during collection, training or logging. Use the minimum necessary data, evaluate relevant subgroups where appropriate and make human review meaningful. An interface must communicate uncertainty instead of turning every output into an authoritative decision.

## References

- [PyTorch documentation](https://pytorch.org/docs/stable/index.html)
- [Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)