# Project: Stock Market Price Prediction

## Overview
- **Title**: Stock Market Price Prediction
- **Category**: Machine Learning · Time Series Forecasting
- **Tagline**: Machine learning and deep learning application that analyzes historical stock market data and predicts stock price trends using a Bidirectional LSTM (BiLSTM) neural network with interactive Streamlit visualization.
- **Technologies Used**: Python, Streamlit, TensorFlow / Keras, BiLSTM, Pandas, NumPy, Matplotlib, yfinance
- **Repository Status**: Repository link is not yet publicly linked on the portfolio.

## Purpose & Problem Solved
Financial stock prices form noisy, non-linear sequential time series where single-point snapshots miss temporal momentum and multi-day trend patterns. This project fetches historical stock market data, models temporal dependencies using a Bidirectional LSTM neural network, and gives users an interactive visual comparison of actual versus predicted price movements.

## What Is BiLSTM & Why Was It Used?
- **What is BiLSTM?**: A Bidirectional Long Short-Term Memory (BiLSTM) network is a recurrent neural network architecture consisting of two LSTM layers processing an input time-series window in opposite directions—one forward (past to recent) and one backward (recent back toward past)—combining both representations before predicting the output.
- **Why Ritheshwaran Used BiLSTM**: Unlike standard feed-forward models, LSTMs capture long-range temporal dependencies across sequential price windows without vanishing-gradient issues. Using a *Bidirectional* LSTM lets the model learn richer contextual patterns across the full historical input window when modeling stock price trends.

## How It Works & Workflow
1. **Historical Data Retrieval**: Downloads historical stock market data (such as Open, High, Low, Close, Volume) using `yfinance`.
2. **Data Processing & Sequence Windowing**: Cleans, formats, and transforms time-series price arrays into sliding sequential input windows using `Pandas` and `NumPy`.
3. **BiLSTM Modeling**: Builds and runs the Bidirectional LSTM sequence model using `TensorFlow / Keras` to predict price trends from historical sequences.
4. **Visualization**: Generates actual versus predicted stock movement plots using `Matplotlib`.
5. **Interactive UI**: Serves the workflow through a `Streamlit` web interface so users can explore historical trends and forecast visualizations interactively.

## Why Each Technology Was Chosen
- **Python**: Standard ecosystem for data science, deep learning, and rapid prototyping.
- **yfinance**: Provides straightforward programmatic access to historical Yahoo Finance market data without manual CSV exports.
- **Pandas & NumPy**: Essential for time-series indexing, cleaning, numerical array shaping, and sequence window construction.
- **TensorFlow / Keras**: High-level deep learning framework used to define, train, and run the BiLSTM neural network cleanly.
- **Matplotlib**: Produces clear comparative line plots of actual versus predicted stock prices.
- **Streamlit**: Chosen to build an interactive Python data/ML web interface quickly without writing separate HTML/CSS/JS frontend code.

## Key Features
- Historical stock data retrieval via `yfinance`.
- Stock price trend analysis.
- BiLSTM-based price prediction using TensorFlow / Keras.
- Actual versus predicted price movement visualization with Matplotlib.
- Interactive Streamlit web interface.

## Scope & Limitations
- Built as a machine learning time-series forecasting and visualization project for historical trend analysis, not for live automated trading or financial investment advice.
- Specific ticker accuracy scores, RMSE/MAE error numbers, and a live deployment or GitHub repository URL are not published in the portfolio records.
