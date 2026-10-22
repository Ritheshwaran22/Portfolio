# Project: Customer Review Sentiment Classifier

## Overview
- **Title**: Customer Review Sentiment Classifier
- **Category**: Machine Learning · Natural Language Processing
- **Tagline**: Classical natural language processing and supervised learning pipeline for binary sentiment classification on customer review data.
- **Technologies Used**: Python, Scikit-learn, Pandas, NumPy, TF-IDF, NLP

## Pipeline & Architecture
1. **Text Preprocessing & Cleaning**:
   - Case normalization and lowercasing.
   - Punctuation stripping, regex noise cleaning, and URL removal.
   - Tokenization and stopword elimination.
2. **Feature Extraction**:
   - Term Frequency-Inverse Document Frequency (TF-IDF) vectorization.
   - N-gram feature capture (unigrams and bigrams) to retain contextual sentiment phrases (e.g., "not good").
3. **Model Exploration & Benchmarking**:
   - Logistic Regression
   - Multinomial Naive Bayes
   - Linear Support Vector Machine (Linear SVM)
4. **Evaluation & Performance Metrics**:
   - Comprehensive model validation using Accuracy, Precision, Recall, and F1-Score.
   - Confusion matrix analysis to inspect false positives and false negatives.
   - Cross-validation to ensure model generalization without overfitting.

## Scope Note
- Repository is currently in active development and will be publicly linked upon release.
