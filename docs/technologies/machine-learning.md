# Machine learning

Find the signal. Test the assumption.

## intro

Machine learning turns examples into models that can make predictions on new inputs. The work is as much about problem formulation and data quality as it is about algorithms. A dependable model must improve on a useful baseline and remain useful under the conditions in which it will actually operate.

## meaning

Training is an optimisation process that adjusts parameters using data. In supervised learning, the objective reflects differences between predictions and labels. Unsupervised methods identify structure, while self-supervised methods derive training signals from the data itself. Generalisation is performance beyond the training examples. Memorising a dataset is not the same as learning a useful rule.

## architecture

A reproducible pipeline separates ingestion, validation, feature preparation, training, model selection and final testing. Transformations learned from data must be fitted only on the training split. A model registry connects an artefact to its configuration and evaluation. Serving code applies the same transformations at inference time. Monitoring compares incoming data and observed outcomes with the assumptions made during development.

## concepts

Features describe inputs; labels represent target outcomes. Loss functions guide optimisation, while evaluation metrics express task quality. Regularisation discourages some forms of overfitting. Cross-validation estimates variation across splits. Class imbalance can make accuracy misleading. Leakage occurs when information unavailable at prediction time enters training or evaluation, often producing impressive results that disappear in production.

## applications

Demand forecasting, document categorisation and anomaly detection illustrate different learning problems. Forecasts require time-aware splits. Classifiers need representative labels and class-specific metrics. Anomaly detectors may have few confirmed examples of failure. Before choosing an algorithm, determine what information is available at decision time and how errors will be corrected after deployment.

## tools

NumPy supports numerical arrays, pandas supports tabular transformations and scikit-learn provides many classical algorithms and pipelines. PyTorch can express custom differentiable models. Experiment tracking tools record configuration and metrics. Dataset validation tools catch unexpected inputs. Choose tools around reproducibility and integration, not simply around the most complex model they support.

## beginner

Use a small tabular dataset and build a baseline predictor. Separate a test set before exploring features. Compare a linear model and a tree model, inspect residuals or a confusion matrix, and explain three examples where the model fails. Save preprocessing with the model so inference does not silently apply a different transformation.

## intermediate

Create time-aware validation for a forecasting task. Add missing-value checks and feature distribution monitoring. Compare performance across relevant slices of data. Measure inference latency under batch and individual requests. Document retraining triggers and rollback criteria before trying to automate model updates.

## advanced

Study causal inference boundaries, uncertainty estimation and out-of-distribution detection. Investigate calibration and selective prediction. Distinguish a model’s predictive usefulness from claims about cause and effect. Design experiments to test whether improved offline metrics translate to better decisions, while accounting for feedback loops created by the deployed system.

## project

Build a public transport delay predictor using appropriately licensed historical data. Split by time rather than randomly mixing future and past observations. Compare against a route-specific historical median. Show prediction intervals and document missing data. Keep the project educational unless the freshness and reliability of its inputs support operational use.

## limits

Historical data may encode unequal treatment or omit important conditions. Labels may be noisy, delayed or affected by previous decisions. Models can drift as users adapt. Collect data responsibly, make uncertainty visible and ensure people can challenge consequential outputs. Record dataset provenance and intended use alongside performance.

## References

- [scikit-learn user guide](https://scikit-learn.org/stable/user_guide.html)