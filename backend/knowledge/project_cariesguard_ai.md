# Project: CariesGuard AI

## Overview
- **Title**: CariesGuard AI
- **Category**: Machine Learning · Healthcare Data
- **Tagline**: Machine learning application that uses health-related dataset features to estimate dental caries risk.
- **Dataset**: NHANES 2017–18
- **Model**: Logistic Regression with L2 regularization (Scikit-learn)
- **Interface**: Streamlit
- **Technologies Used**: Python, Scikit-learn, Logistic Regression, Streamlit, NHANES 2017–18
- **Repository Status**: GitHub repository and live deployment URLs are not yet published on the portfolio.

## Architecture & Workflow
`Dataset → Preprocessing → Logistic Regression → Prediction → Results`
1. **Dataset**: Loads structured health-related features from the NHANES 2017–18 dataset.
2. **Preprocessing**: Prepares and validates input features consistently for model inference.
3. **Logistic Regression**: Applies Logistic Regression with L2 regularization for interpretable, regularized risk estimation.
4. **Prediction**: Computes estimated dental caries risk from user-provided feature values.
5. **Results**: Displays results clearly inside an interactive Streamlit interface.

## Scope & Medical Disclaimer
- CariesGuard AI is an educational machine learning risk-estimation application.
- It is NOT a clinical diagnostic tool and does not replace professional dental advice.
- Unsupported accuracy or ROC-AUC scores are intentionally not claimed in the portfolio records.
